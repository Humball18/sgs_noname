import { get, lib } from "noname";

const distanceSkill = "hb_ak_jiachong_distance";
const blockedSkill = "hb_ak_jiachong_blocked";

export default {
	hb_ak_jiachong: {
		trigger: { global: "useCardToTargeted" },
		logTarget: "target",
		filter(event, player) {
			return event.player !== event.target && !player.hasSkill(blockedSkill) && get.distance(player, event.target) <= 1;
		},
		prompt2(event) {
			return `是否令${get.translation(event.player)}计算与${get.translation(event.target)}的距离+1，直至本回合结束？当前牌为【${get.translation(event.card)}】。`;
		},
		check(event, player) {
			return get.attitude(player, event.player) < 0;
		},
		/**
		 * 只比较原牌的范围条件，避免重新检查已消耗的牌和用牌次数。
		 * @param {GameEvent} event 夹冲的发动事件
		 * @param {GameEvent} trigger 当前目标对应的用牌事件
		 * @param {Player} player 技能拥有者
		 * @returns {Promise<void>}
		 */
		async content(event, trigger, player) {
			const { player: source, target, card } = trigger;
			const inRange = () => lib.filter.targetInRange(card, source, target);
			const before = inRange();
			source.addTempSkill(distanceSkill);
			const counts = source.initStorage(distanceSkill, {});
			counts[target.playerid] = (counts[target.playerid] ?? 0) + 1;
			if (!before || inRange()) {
				return;
			}

			const prevent = get.effect(target, card, source, player) < 0 && target.hp <= 1;
			const { index } = await player.chooseControl({
				controls: ["摸一张牌", "令此牌无效"],
				prompt: `夹冲：${get.translation(source)}使用的【${get.translation(card)}】已超出对${get.translation(target)}的使用距离`,
				choiceList: ["摸一张牌，此牌继续结算", `令此牌对${get.translation(target)}无效，夹冲失效直至本回合结束`],
				ai: () => (prevent ? 1 : 0),
			}).forResult();
			if (index === 1) {
				trigger.excluded.add(target);
				player.addTempSkill(blockedSkill);
			} else {
				await player.draw(1);
			}
		},
	},
	// 修正留在用牌者身上，野鬃本回合停止发动后仍然生效。
	[distanceSkill]: {
		charlotte: true,
		onremove: true,
		mod: {
			globalFrom(from, to, distance) {
				return distance + (from.getStorage(distanceSkill, {})[to.playerid] ?? 0);
			},
		},
	},
	[blockedSkill]: {
		charlotte: true,
	},
};
