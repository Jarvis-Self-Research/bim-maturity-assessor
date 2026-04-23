<script lang="ts">
	import { DIMENSIONS, calculateResults, type AssessmentResult } from '$lib/assessmentData';
	import QuestionnaireForm from '$lib/components/QuestionnaireForm.svelte';
	import ResultsReport from '$lib/components/ResultsReport.svelte';

	// 狀態
	let step: 'intro' | 'questionnaire' | 'results' = $state('intro');
	let orgName = $state('');
	let orgType = $state('');
	let answers: Record<string, number> = $state({});
	let result: AssessmentResult | null = $state(null);

	// 計算已回答題數
	const totalQuestions = DIMENSIONS.reduce((sum, d) => sum + d.questions.length, 0);
	let answeredCount = $derived(Object.keys(answers).length);
	let progressPercent = $derived(Math.round((answeredCount / totalQuestions) * 100));
	let canSubmit = $derived(answeredCount === totalQuestions);

	function updateAnswer(questionId: string, value: number) {
		answers = { ...answers, [questionId]: value };
	}

	function startAssessment() {
		step = 'questionnaire';
		window.scrollTo(0, 0);
	}

	function submitAssessment() {
		result = calculateResults(answers);
		step = 'results';
		window.scrollTo(0, 0);
	}

	function resetAssessment() {
		step = 'intro';
		orgName = '';
		orgType = '';
		answers = {};
		result = null;
		window.scrollTo(0, 0);
	}

	const ORG_TYPES = ['設計顧問公司', '建設公司', '施工承包商', '業主/開發商', '政府機關', '學術機構', '其他'];
</script>

<svelte:head>
	<title>BIM 組織成熟度評估工具 | 育沛研</title>
	<meta name="description" content="基於 ISO 19650 框架的 BIM 組織導入成熟度評估，六大維度深度診斷，提供改進建議與行動計畫。" />
	<link rel="manifest" href="/manifest.json" />
	<meta name="theme-color" content="#6366f1" />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-status-bar-style" content="default" />
	<link rel="apple-touch-icon" href="/icon-192.png" />
</svelte:head>

<!-- 頂部導航列 -->
<header class="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
	<div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
		<div class="flex items-center gap-3">
			<div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
				B
			</div>
			<div>
				<div class="font-bold text-gray-900 text-sm">BIM 成熟度評估</div>
				<div class="text-xs text-gray-500">ISO 19650 框架</div>
			</div>
		</div>
		{#if step !== 'intro'}
			<button
				onclick={resetAssessment}
				class="text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
			>
				← 重新開始
			</button>
		{/if}
	</div>
</header>

<main class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
	<div class="max-w-4xl mx-auto px-4 py-8">

		<!-- 步驟一：介紹頁 -->
		{#if step === 'intro'}
			<div class="text-center mb-12">
				<div class="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl mb-6 shadow-lg">
					<span class="text-4xl">🏗️</span>
				</div>
				<h1 class="text-4xl font-black text-gray-900 mb-4">BIM 組織導入成熟度評估</h1>
				<p class="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
					基於 <strong>ISO 19650</strong> 與 BIM 成熟度模型（Bew-Richards），透過 24 道問題全面診斷您的組織在六大維度的 BIM 能力，生成個人化改進建議。
				</p>
			</div>

			<!-- 六大維度卡片 -->
			<div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
				{#each DIMENSIONS as dim, i}
					<div
						class="rounded-2xl p-5 text-center"
						style="background: linear-gradient(135deg, {dim.color}15, {dim.color}05); border: 1px solid {dim.color}30;"
					>
						<div
							class="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center text-white font-bold text-sm"
							style="background-color: {dim.color}"
						>
							{i + 1}
						</div>
						<div class="font-semibold text-gray-800 text-sm">{dim.name}</div>
						<div class="text-xs text-gray-500 mt-1">{dim.questions.length} 道問題</div>
					</div>
				{/each}
			</div>

			<!-- 組織資訊填寫 -->
			<div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 max-w-xl mx-auto">
				<h2 class="text-xl font-bold text-gray-900 mb-6">填寫組織資訊（可選）</h2>

				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-2">組織名稱</label>
						<input
							bind:value={orgName}
							type="text"
							placeholder="例：○○建設股份有限公司"
							class="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
						/>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-2">組織類型</label>
						<select
							bind:value={orgType}
							class="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
						>
							<option value="">請選擇（可略）</option>
							{#each ORG_TYPES as type}
								<option value={type}>{type}</option>
							{/each}
						</select>
					</div>
				</div>

				<div class="mt-8 space-y-3 text-sm text-gray-500">
					<div class="flex items-center gap-2">
						<span class="text-green-500">✓</span>
						共 {totalQuestions} 道問題，約 5-10 分鐘完成
					</div>
					<div class="flex items-center gap-2">
						<span class="text-green-500">✓</span>
						所有資料僅在本機計算，不上傳至任何伺服器
					</div>
					<div class="flex items-center gap-2">
						<span class="text-green-500">✓</span>
						完成後獲得雷達圖分析 + 改進行動建議
					</div>
				</div>

				<button
					onclick={startAssessment}
					class="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors cursor-pointer text-lg"
				>
					開始評估 →
				</button>
			</div>
		{/if}

		<!-- 步驟二：問卷 -->
		{#if step === 'questionnaire'}
			<!-- 進度條 -->
			<div class="sticky top-16 z-40 bg-white/90 backdrop-blur-sm rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
				<div class="flex justify-between items-center mb-2">
					<span class="text-sm font-medium text-gray-700">評估進度</span>
					<span class="text-sm font-bold text-indigo-600">
						{answeredCount} / {totalQuestions} 題已完成
					</span>
				</div>
				<div class="h-2 bg-gray-100 rounded-full overflow-hidden">
					<div
						class="h-full bg-indigo-600 rounded-full transition-all duration-300"
						style="width: {progressPercent}%"
					></div>
				</div>
				{#if !canSubmit}
					<p class="text-xs text-gray-400 mt-2">請完成所有題目後提交</p>
				{/if}
			</div>

			<QuestionnaireForm {answers} onChange={updateAnswer} />

			<!-- 提交按鈕 -->
			<div class="mt-8 text-center">
				<button
					onclick={submitAssessment}
					disabled={!canSubmit}
					class="px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-200 cursor-pointer"
					style={canSubmit
						? 'background-color: #6366f1; color: white; box-shadow: 0 8px 24px #6366f140;'
						: 'background-color: #e5e7eb; color: #9ca3af; cursor: not-allowed;'}
				>
					{canSubmit ? '查看評估結果 →' : `還需完成 ${totalQuestions - answeredCount} 題`}
				</button>
			</div>
		{/if}

		<!-- 步驟三：結果 -->
		{#if step === 'results' && result}
			<ResultsReport {result} {orgName} />

			<div class="mt-8 text-center space-y-4">
				<p class="text-sm text-gray-500">
					需要專業的 BIM 導入輔導服務？
					<a href="https://www.yuestablish.tw" target="_blank" class="text-indigo-600 font-semibold hover:underline">
						聯繫育沛研 →
					</a>
				</p>
				<button
					onclick={resetAssessment}
					class="px-8 py-3 border-2 border-gray-300 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
				>
					重新評估
				</button>
			</div>
		{/if}
	</div>
</main>

<!-- 頁尾 -->
<footer class="bg-white border-t border-gray-200 py-6 mt-12">
	<div class="max-w-4xl mx-auto px-4 text-center text-sm text-gray-500">
		<p>BIM 組織成熟度評估工具 · 基於 ISO 19650 & Bew-Richards BIM Maturity Model</p>
		<p class="mt-1">
			<a href="https://www.yuestablish.tw" target="_blank" class="text-indigo-600 hover:underline">
				育沛研創設股份有限公司
			</a>
			提供 BIM 整合應用服務及技術研發 · BIM 組織導入輔導
		</p>
	</div>
</footer>
