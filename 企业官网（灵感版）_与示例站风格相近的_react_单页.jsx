import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * 注意：这是一个“风格/布局相近”的原创页面模板，并非对目标站的逐字逐像素复制。
 * - 技术栈：React + Tailwind（已在预览环境中可用）+ shadcn/ui + Framer Motion
 * - 用途：企业官网/品牌着陆页，可替换文案与图片即可上线
 * - 结构：导航 / 头图 / 优势 / 解决方案 / 产品与案例 / 新闻 / 关于 / 合作伙伴 / 联系方式 / 页脚
 * - 使用：将本组件作为根组件渲染；替换 LOGO、菜单、文案与图片资源
 */

const navItems = [
  { label: "首页", href: "#home" },
  { label: "解决方案", href: "#solutions" },
  { label: "产品与案例", href: "#products" },
  { label: "新闻动态", href: "#news" },
  { label: "关于我们", href: "#about" },
  { label: "联系", href: "#contact" },
];

const features = [
  {
    title: "行业经验",
    desc: "多年深耕，理解中国与全球业务场景，助力企业数字化升级。",
  },
  {
    title: "技术平台",
    desc: "云原生、数据中台与移动端一体化方案，灵活扩展。",
  },
  {
    title: "本地化服务",
    desc: "覆盖主要城市的交付团队与生态伙伴，快速响应。",
  },
  {
    title: "合规与安全",
    desc: "符合主流安全与合规标准，保障数据与业务连续性。",
  },
];

const solutions = [
  {
    title: "跨境供应链",
    desc: "打通采购、仓储、物流、清关、结算全链路，提升效率与可视化。",
  },
  {
    title: "品牌出海",
    desc: "从选品、营销到全渠道运营的一站式增长方案。",
  },
  {
    title: "智慧制造",
    desc: "MES/PLM/APS 一体化，连接设备与数据，实现生产提质增效。",
  },
];

const products = [
  {
    title: "数据中台",
    desc: "打通多源数据，统一指标口径，帮助业务快速洞察与决策。",
  },
  {
    title: "营销自动化",
    desc: "私域与公域一体化运营，千人千面的智能触达。",
  },
  {
    title: "移动协同",
    desc: "从协作到审批，移动端随时随地连接业务流程。",
  },
  {
    title: "IoT 设备接入",
    desc: "支持多协议网关，实时采集与边缘计算能力。",
  },
];

const news = [
  {
    title: "公司完成新一轮战略合作签约",
    date: "2025-09-18",
  },
  {
    title: "发布跨境供应链可视化 2.0 版本",
    date: "2025-07-03",
  },
  {
    title: "入选某行业年度优秀解决方案",
    date: "2025-04-26",
  },
];

const partners = ["伙伴A", "伙伴B", "伙伴C", "伙伴D", "伙伴E", "伙伴F"];

export default function LeaStyleLanding() {
  return (
    <div className="min-h-screen bg-white text-gray-900" id="home">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-semibold text-xl">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">LC</span>
            <span>LEA • 企业科技</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="text-sm hover:text-black/80">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button className="rounded-2xl">获取演示</Button>
          </div>
        </div>
      </header>

      {/* 头图区 */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 via-white to-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          >
            连接中国与世界的<br className="hidden sm:block" /> 企业数字化基础设施
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-lg text-gray-600 max-w-2xl"
          >
            以平台化产品与行业方案，帮助企业构建可复制、可扩展的增长引擎。
          </motion.p>
          <div className="mt-8 flex gap-3">
            <Button className="rounded-2xl">立即咨询</Button>
            <Button variant="outline" className="rounded-2xl">下载资料</Button>
          </div>
        </div>
      </section>

      {/* 优势 */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="rounded-2xl h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-6">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 解决方案 */}
      <section id="solutions" className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">行业解决方案</h2>
            <p className="mt-3 text-gray-600">覆盖从供应链到营销的关键业务环节，灵活组合，快速上线。</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="rounded-2xl h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-7">{s.desc}</p>
                    <div className="mt-6"><Button variant="outline" className="rounded-2xl">了解更多</Button></div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 产品与案例 */}
      <section id="products" className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">产品与案例</h2>
              <p className="mt-3 text-gray-600">平台产品与行业案例沉淀，助力规模化复制。</p>
            </div>
            <Button variant="outline" className="rounded-2xl hidden md:inline-flex">全部案例</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="rounded-2xl h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 mb-4" />
                    <p className="text-gray-600 text-sm leading-6">{p.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 新闻动态 */}
      <section id="news" className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10">新闻动态</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((n, i) => (
              <motion.div
                key={n.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="rounded-2xl h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{n.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-500 text-sm">{n.date}</p>
                    <p className="text-gray-600 mt-3">简要摘要占位：这里展示新闻简介内容，支持跳转到详情页。</p>
                    <div className="mt-6"><Button variant="outline" className="rounded-2xl">查看详情</Button></div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 关于我们 */}
      <section id="about" className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">关于我们</h2>
              <p className="mt-4 text-gray-600 leading-7">
                我们是一家以产品为核心、服务为驱动的科技公司，持续投入研发与客户成功，致力于用
                技术创造长期价值。
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li>• 核心团队来自一线互联网与行业龙头</li>
                <li>• 与高校与研究机构共建联合实验室</li>
                <li>• 服务制造、零售、物流、消费品等行业客户</li>
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200" />
          </div>
        </div>
      </section>

      {/* 合作伙伴 */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">合作伙伴</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {partners.map((p) => (
              <div key={p} className="h-16 rounded-xl bg-gray-50 border flex items-center justify-center text-gray-500">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section id="contact" className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">联系与支持</h2>
              <p className="mt-4 text-gray-600">留下您的需求，我们将尽快与您联系。</p>
              <div className="mt-6 space-y-3 text-gray-700">
                <p>商务合作：biz@example.com</p>
                <p>媒体垂询：media@example.com</p>
                <p>招聘邮箱：hr@example.com</p>
                <p>公司地址：上海市浦东新区示例路 88 号</p>
              </div>
            </div>
            <Card className="rounded-2xl">
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600">姓名</label>
                    <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="您的姓名" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">邮箱</label>
                    <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="name@example.com" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">需求描述</label>
                    <textarea className="mt-1 w-full rounded-xl border px-3 py-2 h-28" placeholder="请简单描述您的项目需求…" />
                  </div>
                  <Button className="rounded-2xl w-full">提交</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} LEA • 企业科技 版权所有</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-700">隐私政策</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-gray-700">服务条款</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
