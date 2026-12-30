// ClashMi 覆写脚本：AI 固定出口 + Google 登录域名
// 作用：新建只含美国 A[IEPL] 一个节点的手动 AI 分组，
// 并把 AI 域名与 Google 登录域名规则插到订阅规则最前面。
// 更新订阅不会冲掉本覆写。

function main(config) {
  const proxies = (config.proxies || []).map((p) => p.name);
  const node =
    proxies.find((n) => n.includes("美国") && n.includes("A[IEPL]")) ||
    proxies.find((n) => n.includes("美国"));
  if (!node) return config;

  config["proxy-groups"] = (config["proxy-groups"] || []).filter(
    (g) => g.name !== "AI"
  );
  config["proxy-groups"].unshift({
    name: "AI",
    type: "select",
    proxies: [node],
  });

  const rules = [
    "DOMAIN,accounts.google.com,AI",
    "DOMAIN,myaccount.google.com,AI",
    "DOMAIN-SUFFIX,openai.com,AI",
    "DOMAIN-SUFFIX,chatgpt.com,AI",
    "DOMAIN-SUFFIX,oaistatic.com,AI",
    "DOMAIN-SUFFIX,oaiusercontent.com,AI",
    "DOMAIN-SUFFIX,anthropic.com,AI",
    "DOMAIN-SUFFIX,claude.ai,AI",
    "DOMAIN-SUFFIX,gemini.google.com,AI",
    "DOMAIN-SUFFIX,aistudio.google.com,AI",
    "DOMAIN-SUFFIX,notebooklm.google.com,AI",
    "DOMAIN-SUFFIX,labs.google,AI",
    "DOMAIN-SUFFIX,colab.research.google.com,AI",
    "DOMAIN-SUFFIX,openrouter.ai,AI",
  ];
  config.rules = rules.concat(config.rules || []);
  return config;
}
