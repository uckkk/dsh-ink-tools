import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "笔墨纸砚";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "ink_tools",
    description: "笔墨纸砚：按参数返回书法学习方案。",
    parameters: {"style":{"type":"string","description":"用途（日常练习/创作作品/小楷/大字榜书/篆刻边款），默认日常练习"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const style = a.style || "日常练习";
  const rows = {
    "日常练习": { pen: "兼毫/狼毫中楷笔", ink: "墨汁（一得阁等）即可", paper: "机制毛边纸/米字格纸", tip: "新人不必买名笔，好用顺手即可" },
    "创作作品": { pen: "狼毫/羊毫按书体配", ink: "研磨墨或好墨汁", paper: "宣纸（生宣写意/熟宣工整）", tip: "创作前试纸试墨，防洇墨" },
    "小楷": { pen: "小狼毫/小兼毫", ink: "浓墨（墨汁可加墨锭研磨）", paper: "熟宣/蜡笺", tip: "小楷笔锋尖细，蓄墨好" },
    "大字榜书": { pen: "大斗笔/提斗笔", ink: "浓墨多量", paper: "生宣或墙壁直接书写", tip: "大字用臂力，勿只用手腕" },
    "篆刻边款": { pen: "小楷笔/硬笔", ink: "浓墨", paper: "连史纸拓印", tip: "边款用小楷或篆书" },
  };
  const r = rows[style] || rows["日常练习"];
  return { output: { style, pen: r.pen, ink: r.ink, paper: r.paper, tip: r.tip, note: "工具养护：毛笔用后清水洗净、笔锋理顺、悬挂晾干；墨汁用后盖紧防干。" } };
})(args),
  }));
}

export { apply, inject, name };
