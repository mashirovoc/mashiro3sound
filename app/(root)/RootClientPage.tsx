"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoChevronForwardOutline,
  IoColorFilterOutline,
  IoFlashOutline,
  IoFunnelOutline,
  IoLogoWindows,
  IoMusicalNotesOutline,
  IoPulseOutline,
  IoTrendingUpOutline,
} from "react-icons/io5";

const plugins = [
  {
    id: "synth",
    name: "Synth",
    description:
      "シンプルな3オシレーターシンセサイザー。直感的な操作で幅広いサウンドを生成できます。",
    icon: <IoMusicalNotesOutline size={28} />,
    color: "bg-violet-100 text-violet-600",
    badge: "Synthesizer",
  },
  {
    id: "audiomagick",
    name: "AudioMagick",
    description:
      "刺すだけで音にパンチがキマる。手軽にサウンドを太く、存在感のある音に仕上げるマジックプラグイン。",
    icon: <IoFlashOutline size={28} />,
    color: "bg-amber-100 text-amber-600",
    badge: "Effect",
  },
  {
    id: "drops",
    name: "Drops",
    description: "ドロップの前にぶち上げエフェクト。盛り上がりを演出します。",
    icon: <IoTrendingUpOutline size={28} />,
    color: "bg-pink-100 text-pink-600",
    badge: "Effect",
  },
  {
    id: "filter",
    name: "Filter",
    description:
      "シンプルなハイパス・ローパスフィルター。すぐに使えるフィルタープラグイン。",
    icon: <IoFunnelOutline size={28} />,
    color: "bg-emerald-100 text-emerald-600",
    badge: "Effect",
  },
  {
    id: "sidechain",
    name: "Sidechain",
    description:
      "シンプルなサイドチェーンプラグイン。ノブひとつでダッキングを直感的にコントロールできます。",
    icon: <IoPulseOutline size={28} />,
    color: "bg-rose-100 text-rose-600",
    badge: "Effect",
  },
  {
    id: "pitcher",
    name: "Pitcher",
    description:
      "ピッチ・フォルマントを自在に変更。ボーカルやサウンドのキャラクターを簡単にコントロールできます。",
    icon: <IoColorFilterOutline size={28} />,
    color: "bg-sky-100 text-sky-600",
    badge: "Effect",
  },
];

export default function RootClientPage() {
  return (
    <div className="selection:bg-violet-100 overflow-x-hidden">
      <main>
        <section className="pt-32 pb-20 px-6">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Badge variant="secondary">v0.1.0-beta Available Now</Badge>
              <h1 className="mt-6 mb-8 text-5xl md:text-7xl font-black tracking-tighter">
                サウンドを、
                <br />
                もっと自由に。
              </h1>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                <Button
                  size="lg"
                  className="h-16 px-10 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white gap-3 transition-all text-lg font-bold"
                  asChild
                >
                  <Link href="https://distribution.mashiro3.com/mashiro3sound-installer/0.1.0/mashiro3sound-installer.exe">
                    <IoLogoWindows size={24} />
                    Windowsダウンロード
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-10 rounded-2xl gap-2 text-lg"
                  asChild
                >
                  <Link href="/downloads">他のバージョンを見る</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6 bg-slate-50">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                ラインナップ
              </h2>
              <p className="text-slate-500 text-lg">
                すべて無料で公開しています。
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {plugins.map((plugin, i) => (
                <motion.div
                  key={plugin.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col gap-5 hover:shadow-lg hover:border-violet-200 transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${plugin.color}`}
                  >
                    {plugin.icon}
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-3 text-xs">
                      {plugin.badge}
                    </Badge>
                    <h3 className="text-xl font-bold mb-2">{plugin.name}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {plugin.description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <Link
                      href="/downloads"
                      className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors group"
                    >
                      ダウンロードページへ
                      <IoChevronForwardOutline className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 text-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-12 tracking-tight">
              さあ、新しいサウンド体験へ。
            </h2>
            <div className="flex flex-col items-center gap-6">
              <Button
                size="lg"
                className="h-16 px-10 rounded-2xl bg-primary text-white gap-3 hover:scale-105 transition-all text-xl font-bold"
                asChild
              >
                <Link href="https://distribution.mashiro3.com/mashiro3sound-installer/0.1.0/mashiro3sound-installer.exe">
                  <IoLogoWindows size={28} />
                  Windowsダウンロード
                </Link>
              </Button>
              <Link href="/downloads">
                <button className="text-slate-400 hover:text-slate-600 transition flex items-center gap-1 font-medium group">
                  他のバージョンを見る
                  <IoChevronForwardOutline className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
