<script lang="ts">
	import { DIMENSIONS, MATURITY_LEVELS, IMPROVEMENT_SUGGESTIONS, type AssessmentResult } from '$lib/assessmentData';

	interface Props {
		result: AssessmentResult;
		orgName?: string;
	}

	let { result, orgName = '' }: Props = $props();

	const maturity = $derived(MATURITY_LEVELS[result.level]);

	// ── SVG 雷達圖 ──
	const CENTER = 200;
	const RADIUS = 150;
	const LEVELS = 5;

	function polarToXY(angle: number, r: number): { x: number; y: number } {
		const rad = ((angle - 90) * Math.PI) / 180;
		return { x: CENTER + r * Math.cos(rad), y: CENTER + r * Math.sin(rad) };
	}

	function makePolygon(values: number[], maxVal: number = 1): string {
		const step = 360 / DIMENSIONS.length;
		return DIMENSIONS.map((_, i) => {
			const ratio = (values[i] ?? 0) / maxVal;
			const { x, y } = polarToXY(step * i, RADIUS * ratio);
			return `${x},${y}`;
		}).join(' ');
	}

	function gridPolygon(level: number): string {
		const step = 360 / DIMENSIONS.length;
		const r = (RADIUS / LEVELS) * level;
		return DIMENSIONS.map((_, i) => {
			const { x, y } = polarToXY(step * i, r);
			return `${x},${y}`;
		}).join(' ');
	}

	const scoreValues = $derived(DIMENSIONS.map(d => result.dimensions[d.id]?.avgScore ?? 0));
	const scorePolygon = $derived(makePolygon(scoreValues, 4)); // 最高分 4

	// ── 改進建議 (取分數最低的 3 個維度) ──
	const sortedDims = $derived([...DIMENSIONS]
		.map(d => ({
			...d,
			score: result.dimensions[d.id]?.avgScore ?? 0
		}))
		.sort((a, b) => a.score - b.score)
		.slice(0, 3));

	// ── 列印/匯出 ──
	function printReport() {
		window.print();
	}
</script>

<div class="space-y-8">
	<!-- 標題 -->
	<div class="text-center">
		<h2 class="text-3xl font-black text-gray-900 mb-2">
			{orgName ? `${orgName} — ` : ''}BIM 成熟度評估報告
		</h2>
		<p class="text-gray-500 text-sm">
			生成日期：{new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}
		</p>
	</div>

	<!-- 整體評級卡片 -->
	<div
		class="rounded-3xl p-8 text-center shadow-lg"
		style="background: linear-gradient(135deg, {maturity.color}20, {maturity.color}08); border: 2px solid {maturity.color}40;"
	>
		<div
			class="inline-flex items-center px-4 py-1 rounded-full text-sm font-bold mb-4"
			style="background-color: {maturity.color}; color: white;"
		>
			Level {result.level} — {maturity.label}
		</div>
		<div class="text-6xl font-black mb-2" style="color: {maturity.color};">
			{result.totalScore}
		</div>
		<div class="text-gray-500 text-sm mb-4">滿分 {result.maxScore} 分（{result.percentage}%）</div>
		<p class="text-gray-700 max-w-xl mx-auto leading-relaxed">{maturity.description}</p>
	</div>

	<!-- 雷達圖 + 維度分數 -->
	<div class="grid md:grid-cols-2 gap-6">
		<!-- 雷達圖 -->
		<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
			<h3 class="font-bold text-gray-800 mb-4 text-center">六維度能力雷達圖</h3>
			<svg viewBox="0 0 400 400" class="w-full max-w-xs mx-auto block" role="img" aria-label="BIM 成熟度雷達圖">
				<!-- 網格 -->
				{#each Array.from({ length: LEVELS }, (_, i) => i + 1) as level}
					<polygon
						points={gridPolygon(level)}
						fill="none"
						stroke="#e5e7eb"
						stroke-width="1"
					/>
				{/each}

				<!-- 軸線 -->
				{#each DIMENSIONS as _, i}
					{@const step = 360 / DIMENSIONS.length}
					{@const end = polarToXY(step * i, RADIUS)}
					<line
						x1={CENTER}
						y1={CENTER}
						x2={end.x}
						y2={end.y}
						stroke="#e5e7eb"
						stroke-width="1"
					/>
				{/each}

				<!-- 分數多邊形 -->
				<polygon
					points={scorePolygon}
					fill="#6366f130"
					stroke="#6366f1"
					stroke-width="2"
					stroke-linejoin="round"
				/>

				<!-- 分數點 -->
				{#each DIMENSIONS as dim, i}
					{@const step = 360 / DIMENSIONS.length}
					{@const score = result.dimensions[dim.id]?.avgScore ?? 0}
					{@const ratio = score / 4}
					{@const pt = polarToXY(step * i, RADIUS * ratio)}
					<circle cx={pt.x} cy={pt.y} r="5" fill="#6366f1" stroke="white" stroke-width="2" />
				{/each}

				<!-- 維度標籤 -->
				{#each DIMENSIONS as dim, i}
					{@const step = 360 / DIMENSIONS.length}
					{@const label = polarToXY(step * i, RADIUS + 30)}
					<text
						x={label.x}
						y={label.y}
						text-anchor="middle"
						dominant-baseline="middle"
						class="text-xs fill-gray-600"
						font-size="11"
						font-weight="600"
					>
						{dim.shortName ?? dim.name.substring(0, 4)}
					</text>
				{/each}

				<!-- 中心點 -->
				<circle cx={CENTER} cy={CENTER} r="3" fill="#6366f1" />
			</svg>
		</div>

		<!-- 維度分數列表 -->
		<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
			<h3 class="font-bold text-gray-800 mb-4">各維度得分明細</h3>
			<div class="space-y-4">
				{#each DIMENSIONS as dim}
					{@const dimResult = result.dimensions[dim.id]}
					{@const score = dimResult?.avgScore ?? 0}
					{@const pct = Math.round((score / 4) * 100)}
					<div>
						<div class="flex justify-between items-center mb-1">
							<span class="text-sm font-medium text-gray-700">{dim.name}</span>
							<span class="text-sm font-bold" style="color: {dim.color}">
								{score.toFixed(1)} / 4.0
							</span>
						</div>
						<div class="h-2 bg-gray-100 rounded-full overflow-hidden">
							<div
								class="h-full rounded-full transition-all duration-500"
								style="width: {pct}%; background-color: {dim.color};"
							></div>
						</div>
						<div class="flex justify-between text-xs text-gray-400 mt-0.5">
							<span>{dimResult?.rawScore ?? 0} / {dimResult?.maxScore ?? 0} 分</span>
							<span>{pct}%</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<!-- 改進建議 -->
	<div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
		<h3 class="font-bold text-gray-800 mb-2">🎯 優先改進建議</h3>
		<p class="text-sm text-gray-500 mb-6">以下為得分最低的三個維度，建議優先投入資源改進：</p>

		<div class="grid md:grid-cols-3 gap-4">
			{#each sortedDims as dim, rank}
				{@const suggestions = IMPROVEMENT_SUGGESTIONS[dim.id] ?? []}
				<div
					class="rounded-2xl p-5"
					style="background: linear-gradient(135deg, {dim.color}12, {dim.color}05); border: 1px solid {dim.color}30;"
				>
					<div class="flex items-center gap-2 mb-3">
						<span
							class="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center text-white"
							style="background-color: {dim.color};"
						>
							{rank + 1}
						</span>
						<span class="font-bold text-gray-800 text-sm">{dim.name}</span>
					</div>
					<div class="text-xs font-medium mb-3" style="color: {dim.color};">
						得分：{dim.score.toFixed(1)} / 4.0
					</div>
					<ul class="space-y-2">
						{#each suggestions.slice(0, 3) as suggestion}
							<li class="flex items-start gap-2 text-xs text-gray-600">
								<span class="mt-0.5 flex-shrink-0" style="color: {dim.color};">▸</span>
								<span>{suggestion}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>

	<!-- 下一步行動計畫 -->
	<div
		class="rounded-2xl p-6"
		style="background: linear-gradient(135deg, #6366f115, #818cf808); border: 2px solid #6366f130;"
	>
		<h3 class="font-bold text-gray-800 mb-4">📋 建議行動計畫</h3>
		<div class="grid md:grid-cols-3 gap-4 text-sm">
			<div class="bg-white rounded-xl p-4 shadow-sm">
				<div class="font-bold text-orange-600 mb-2">🔥 短期（0-3 個月）</div>
				<ul class="space-y-1 text-gray-600">
					{#each maturity.shortTermActions as action}
						<li class="flex items-start gap-2">
							<span class="text-orange-400 mt-0.5">•</span>
							<span>{action}</span>
						</li>
					{/each}
				</ul>
			</div>
			<div class="bg-white rounded-xl p-4 shadow-sm">
				<div class="font-bold text-blue-600 mb-2">📈 中期（3-12 個月）</div>
				<ul class="space-y-1 text-gray-600">
					{#each maturity.midTermActions as action}
						<li class="flex items-start gap-2">
							<span class="text-blue-400 mt-0.5">•</span>
							<span>{action}</span>
						</li>
					{/each}
				</ul>
			</div>
			<div class="bg-white rounded-xl p-4 shadow-sm">
				<div class="font-bold text-green-600 mb-2">🚀 長期（12 個月以上）</div>
				<ul class="space-y-1 text-gray-600">
					{#each maturity.longTermActions as action}
						<li class="flex items-start gap-2">
							<span class="text-green-400 mt-0.5">•</span>
							<span>{action}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>

	<!-- 列印按鈕 -->
	<div class="text-center print:hidden">
		<button
			onclick={printReport}
			class="px-6 py-3 border-2 border-gray-300 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
		>
			🖨️ 列印 / 儲存 PDF
		</button>
	</div>
</div>

<style>
	@media print {
		:global(header), :global(footer) {
			display: none !important;
		}
	}
</style>
