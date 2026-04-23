<script lang="ts">
	import { DIMENSIONS, SCORE_LABELS } from '$lib/assessmentData';

	interface Props {
		answers: Record<string, number>;
		onChange: (questionId: string, value: number) => void;
	}

	let { answers, onChange }: Props = $props();
</script>

<div class="space-y-8">
	{#each DIMENSIONS as dimension, dimIndex}
		<section
			class="rounded-2xl overflow-hidden shadow-sm"
			style="border: 2px solid {dimension.color}30;"
		>
			<!-- 維度標題列 -->
			<div
				class="px-6 py-4 flex items-center gap-4"
				style="background: linear-gradient(135deg, {dimension.color}20, {dimension.color}08);"
			>
				<div
					class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
					style="background-color: {dimension.color};"
				>
					{dimIndex + 1}
				</div>
				<div>
					<h2 class="font-bold text-gray-900">{dimension.name}</h2>
					<p class="text-xs text-gray-500 mt-0.5">{dimension.description}</p>
				</div>
				<div class="ml-auto text-xs font-medium" style="color: {dimension.color};">
					{dimension.questions.filter(q => answers[q.id] !== undefined).length} / {dimension.questions.length} 已回答
				</div>
			</div>

			<!-- 問題列表 -->
			<div class="bg-white divide-y divide-gray-50">
				{#each dimension.questions as question, qIndex}
					<div class="px-6 py-5">
						<div class="flex items-start gap-3 mb-4">
							<span
								class="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white mt-0.5"
								style="background-color: {dimension.color}60;"
							>
								{qIndex + 1}
							</span>
							<p class="text-sm font-medium text-gray-800 leading-relaxed">{question.text}</p>
						</div>

						<!-- 評分選項 -->
						<div class="grid grid-cols-5 gap-2 pl-9">
							{#each SCORE_LABELS as label, scoreVal}
								{@const isSelected = answers[question.id] === scoreVal}
								<button
									onclick={() => onChange(question.id, scoreVal)}
									class="flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200 cursor-pointer border-2"
									style={isSelected
										? `border-color: ${dimension.color}; background-color: ${dimension.color}15;`
										: 'border-color: #e5e7eb; background-color: #f9fafb;'}
									title={label}
								>
									<div
										class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
										style={isSelected
											? `border-color: ${dimension.color}; background-color: ${dimension.color};`
											: 'border-color: #d1d5db; background-color: white;'}
									>
										{#if isSelected}
											<svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
												<path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
											</svg>
										{/if}
									</div>
									<span
										class="text-xs text-center font-medium leading-tight"
										style={isSelected ? `color: ${dimension.color};` : 'color: #6b7280;'}
									>
										{label}
									</span>
									<span
										class="text-xs font-bold"
										style={isSelected ? `color: ${dimension.color};` : 'color: #9ca3af;'}
									>
										{scoreVal}
									</span>
								</button>
							{/each}
						</div>

						<!-- 評分說明提示 -->
						{#if question.hint}
							<p class="pl-9 mt-3 text-xs text-gray-400 leading-relaxed">
								💡 {question.hint}
							</p>
						{/if}
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>
