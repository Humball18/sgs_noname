import skills from "./skill.js";

export const type = "extension";

export default function () {
	return {
		name: "humball",
		editable: false,
		connect: false,
		config: {},
		help: {},
		// 引擎只为提供 content 入口的扩展注册 package。
		content() {},
		package: {
			character: {
				character: {
					hb_ak_yezong: {
						sex: "female",
						group: "shu",
						hp: 4,
						skills: ["hb_ak_jiachong"],
						dieAudios: [],
					},
				},
				characterSort: {
					humball: {
						arknights: ["hb_ak_yezong"],
						hb_sgs_extra: [],
					},
				},
				translate: {
					humball: "humball",
					arknights: "arknights",
					hb_sgs_extra: "hb_sgs_extra",
					hb_ak_yezong: "野鬃",
				},
			},
			card: { card: {}, translate: {}, list: [] },
			skill: {
				skill: skills,
				translate: {
					hb_ak_jiachong: "夹冲",
					hb_ak_jiachong_info: "当距离1以内的一名角色成为一张牌的目标时，若其不是使用者，你可以令使用者计算与其的距离+1，直至当前回合结束。若其因此不再是此牌的合法目标，你选择一项：①摸一张牌。②令此牌对其无效，此技能失效直至回合结束。",
				},
			},
			author: "Humball18",
			version: "0.1.0",
		},
		files: { character: [], card: [], skill: [], audio: [] },
	};
}
