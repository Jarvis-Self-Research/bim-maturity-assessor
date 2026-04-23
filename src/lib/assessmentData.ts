// BIM 組織導入成熟度評估資料
// 基於 ISO 19650 + BIM Maturity Model (Bew-Richards) + NBS BIM Toolkit 框架

// ── 評分標籤（0-4）──
export const SCORE_LABELS = [
	'未實施',
	'初步嘗試',
	'部分實施',
	'大多數實施',
	'完全實施'
] as const;

// ── 介面定義 ──
export interface Question {
	id: string;
	text: string;
	hint?: string;
}

export interface Dimension {
	id: string;
	name: string;
	shortName: string;
	nameEn: string;
	color: string;
	description: string;
	questions: Question[];
}

export interface MaturityLevel {
	level: number;
	label: string;
	description: string;
	color: string;
	minScore: number;
	maxScore: number;
	shortTermActions: string[];
	midTermActions: string[];
	longTermActions: string[];
}

export interface DimensionResult {
	id: string;
	name: string;
	rawScore: number;
	maxScore: number;
	avgScore: number; // 0-4 scale
}

export interface AssessmentResult {
	level: number;
	totalScore: number;
	maxScore: number;
	percentage: number;
	dimensions: Record<string, DimensionResult>;
}

// ── 成熟度等級 ──
export const MATURITY_LEVELS: MaturityLevel[] = [
	{
		level: 0,
		label: '初始階段',
		description: '無 BIM 導入意識，作業流程完全依賴 2D 圖面，各方資訊孤立，無標準化流程。建議先從理解 BIM 價值、選定試點專案開始。',
		color: '#ef4444',
		minScore: 0,
		maxScore: 20,
		shortTermActions: [
			'安排 BIM 概念認知工作坊（管理層 + 執行層）',
			'選定一個試點小型專案進行 3D 建模實驗',
			'調查並盤點現有 CAD 工具使用狀況'
		],
		midTermActions: [
			'採購並評估主流 BIM 軟體（Revit / ArchiCAD 等）',
			'委外制定初版組織 BIM 協議（BIM Protocol）',
			'招募或指定一位 BIM 負責人（Coordinator）'
		],
		longTermActions: [
			'完成首個完整 BIM 執行專案，進行效益量化',
			'建立內部 BIM 標準文件庫（SOP / Template）',
			'爭取參加政府或業主的 BIM 要求案件'
		]
	},
	{
		level: 1,
		label: '意識階段',
		description: '部分人員了解 BIM，已嘗試 3D 建模但未系統化，檔案管理混亂，無統一標準。重點應放在建立標準和共識。',
		color: '#f97316',
		minScore: 21,
		maxScore: 40,
		shortTermActions: [
			'盤點現有 BIM 軟體和技能，識別能力缺口',
			'草擬 BIM 命名規範與檔案管理規則',
			'制定 BIM 工具標準化採購計畫'
		],
		midTermActions: [
			'完成 CDE 平台評估與試用（ACC / BIM 360 等）',
			'制定正式 BIM Execution Plan（BEP）範本',
			'啟動系統化內部 BIM 訓練課程'
		],
		longTermActions: [
			'達到 ISO 19650 Level 2 基本要求',
			'建立跨專業 BIM 協調機制（設計+結構+機電）',
			'完成至少 3 個標準化 BIM 專案，整理案例'
		]
	},
	{
		level: 2,
		label: '標準化階段',
		description: '已建立 BIM 標準（BIM Protocol/EIR），在特定專案中協作，基本符合 ISO 19650 Level 2。重點是擴大應用範圍和深度。',
		color: '#eab308',
		minScore: 41,
		maxScore: 60,
		shortTermActions: [
			'審查現有 BIM Protocol，對標 ISO 19650 缺口',
			'強化碰撞偵測流程，建立雙週碰撞報告機制',
			'啟動 5D 量估或 4D 排程試驗工作流'
		],
		midTermActions: [
			'推廣 CDE 平台至所有在建 BIM 專案',
			'建立模型品質驗收 Checklist（QA/QC 流程）',
			'制度化 BIM 訓練，推動人員取得外部認證'
		],
		longTermActions: [
			'整合業主設施管理需求（資產資訊 AIM）',
			'建立 BIM KPI 追蹤儀表板',
			'開始探索數位孿生應用可行性'
		]
	},
	{
		level: 3,
		label: '整合階段',
		description: '跨部門/跨組織協作 BIM，CDE 平台運作順暢，數據驅動決策，開始探索數位孿生。重點是精進效益量化與創新應用。',
		color: '#22c55e',
		minScore: 61,
		maxScore: 80,
		shortTermActions: [
			'建立 BIM ROI 量化報告框架',
			'推動供應鏈（承包商、顧問）符合 BIM 要求',
			'評估 AI 輔助 BIM 應用工具（Autodesk AI 等）'
		],
		midTermActions: [
			'連結 BIM 模型與 FM 系統（CAFM/CMMS）',
			'建立組織級知識庫，系統化整理 BIM 最佳實踐',
			'推動全生命週期（設計→施工→維運）資訊移交'
		],
		longTermActions: [
			'導入數位孿生（Digital Twin）平台',
			'爭取 ISO 19650 合規認證或評估',
			'建立 BIM 競爭優勢，形成市場差異化定位'
		]
	},
	{
		level: 4,
		label: '優化階段',
		description: '全生命週期 BIM 應用，設施管理整合，AI 輔助分析，持續改善 BIM 流程，達到 ISO 19650 完整實踐。引領業界標準。',
		color: '#3b82f6',
		minScore: 81,
		maxScore: 96,
		shortTermActions: [
			'建立 BIM 創新研究小組，持續追蹤新技術',
			'定期發布 BIM 效益報告，強化業主信任',
			'輔導供應鏈夥伴提升 BIM 能力'
		],
		midTermActions: [
			'推動數位孿生資料互動（IoT + BIM 整合）',
			'建立組織 BIM 品牌，參與標準制定工作',
			'導入機器學習輔助施工品質分析'
		],
		longTermActions: [
			'發展 BIM 服務輸出能力（顧問化）',
			'探索 OpenBIM 生態系整合（IFC 6 / bSDD）',
			'建立 BIM 量化影響力報告，作為市場競爭武器'
		]
	}
];

// ── 評估維度 ──
export const DIMENSIONS: Dimension[] = [
	{
		id: 'policy',
		name: '政策與標準',
		shortName: '政策標準',
		nameEn: 'Policy & Standards',
		color: '#6366f1',
		description: '組織 BIM 政策、EIR/BIM Protocol 制定、ISO 19650 符合程度',
		questions: [
			{
				id: 'policy_1',
				text: '組織已制定正式的 BIM 執行計畫（BEP/BIM Protocol）',
				hint: 'BIM Execution Plan 涵蓋角色、責任、交付標準與工具清單'
			},
			{
				id: 'policy_2',
				text: '有明確的雇主資訊需求（EIR / OIR）文件',
				hint: '對外採購時清楚定義模型精度（LOD）與交付格式要求'
			},
			{
				id: 'policy_3',
				text: '組織參照或符合 ISO 19650 標準流程',
				hint: '資訊管理流程對應 ISO 19650-2 各個規範要求點'
			},
			{
				id: 'policy_4',
				text: '有定期審查和更新 BIM 標準的機制',
				hint: '至少每年一次評估標準適用性並更新，有明確的審查責任人'
			}
		]
	},
	{
		id: 'technology',
		name: '技術與工具',
		shortName: '技術工具',
		nameEn: 'Technology & Tools',
		color: '#8b5cf6',
		description: 'BIM 軟體配置、IFC 互操作性、硬體及雲端基礎設施',
		questions: [
			{
				id: 'tech_1',
				text: '組織使用主流 BIM 建模工具（Revit / ArchiCAD / Tekla 等）',
				hint: '超過 60% 的專案使用 BIM 工具進行設計或施工規劃'
			},
			{
				id: 'tech_2',
				text: '能夠匯出並驗證 IFC 格式的模型',
				hint: '支援 IFC 2x3 或 IFC4，並可用 Solibri / BIM Collab 等工具驗證'
			},
			{
				id: 'tech_3',
				text: '已建立共同資料環境（CDE）供多方協作',
				hint: '如 BIM 360 / Procore / ACC / Autodesk Docs 等平台正在使用中'
			},
			{
				id: 'tech_4',
				text: '硬體配置與雲端資源足以支援 BIM 工作流',
				hint: '繪圖工作站規格、高速網路、雲端儲存空間均能滿足需求'
			}
		]
	},
	{
		id: 'process',
		name: '流程與工作法',
		shortName: '流程協作',
		nameEn: 'Process & Workflow',
		color: '#ec4899',
		description: '跨階段 BIM 協作流程、碰撞檢測、4D/5D 應用',
		questions: [
			{
				id: 'proc_1',
				text: '設計、施工、機電各專業使用同一協調模型（Federated Model）',
				hint: '模型整合有明確負責人，並有定期更新排程（如每週同步一次）'
			},
			{
				id: 'proc_2',
				text: '定期執行碰撞偵測（Clash Detection）並記錄解決結果',
				hint: '使用 Navisworks / Solibri 等工具，有 BCF 問題追蹤清單與解決確認'
			},
			{
				id: 'proc_3',
				text: 'BIM 模型資訊用於工程估價（5D）或排程（4D）',
				hint: '從模型自動萃取數量清單（BQ），或模型連結工程時程（P6 / MS Project）'
			},
			{
				id: 'proc_4',
				text: '變更管理流程整合 BIM 模型更新',
				hint: '設計變更時 BIM 模型同步更新，有版本控制與修訂追蹤記錄'
			}
		]
	},
	{
		id: 'people',
		name: '人才與培訓',
		shortName: '人才培訓',
		nameEn: 'People & Training',
		color: '#14b8a6',
		description: 'BIM 人才配置、教育訓練計畫、組織文化與變革管理',
		questions: [
			{
				id: 'ppl_1',
				text: '組織設有專職或兼職的 BIM 協調師（BIM Coordinator）',
				hint: '有人正式負責 BIM 標準維護、人員訓練和跨專業協調'
			},
			{
				id: 'ppl_2',
				text: 'BIM 相關教育訓練計畫已制度化（非臨時性）',
				hint: '有年度訓練預算與課程計畫，並追蹤人員技能提升狀況'
			},
			{
				id: 'ppl_3',
				text: '大多數參與 BIM 專案的人員已通過基礎培訓',
				hint: '超過 70% 的 BIM 專案人員完成內部或外部認可的訓練課程'
			},
			{
				id: 'ppl_4',
				text: '管理階層積極支持並參與 BIM 導入決策',
				hint: 'BIM 導入有高層授權、資源分配（預算、人力），主管定期關注 BIM 成效'
			}
		]
	},
	{
		id: 'data',
		name: '資料管理',
		shortName: '資料管理',
		nameEn: 'Data Management',
		color: '#f59e0b',
		description: '資訊命名規範、資產資料整合、設施管理 FM 連結',
		questions: [
			{
				id: 'data_1',
				text: '已制定統一的 BIM 命名規範（檔案、元件、空間等）',
				hint: '採用 BS EN ISO 19650 或組織自訂的一致性命名規則，全員遵循'
			},
			{
				id: 'data_2',
				text: '模型包含設施管理所需的資產資訊（Asset Information）',
				hint: '設備型號、保固日期、維護排程等資料嵌入 BIM 模型屬性集（Pset）'
			},
			{
				id: 'data_3',
				text: 'BIM 資料移交至業主後可用於設施管理（FM）系統',
				hint: '模型資料可匯入 CAFM / CMMS 或 Digital Twin 平台並持續使用'
			},
			{
				id: 'data_4',
				text: '有資料品質驗證機制（Model Quality Assurance）',
				hint: '使用 model checker 驗證模型規範符合度，有書面驗收標準與流程'
			}
		]
	},
	{
		id: 'value',
		name: '價值與量化',
		shortName: '價值量化',
		nameEn: 'Value & Measurement',
		color: '#84cc16',
		description: 'BIM ROI 追蹤、KPI 設定、業主效益溝通',
		questions: [
			{
				id: 'val_1',
				text: '組織追蹤 BIM 帶來的可量化效益（如：節省工時、減少錯誤）',
				hint: '有專案前後對比資料、工時記錄或 RFI 統計，可呈現 BIM ROI'
			},
			{
				id: 'val_2',
				text: '有設定 BIM KPI 並定期評估達成狀況',
				hint: '如：碰撞減少率、RFI 降低數量、工期準確度等指標有定期追蹤'
			},
			{
				id: 'val_3',
				text: '能夠向業主清楚說明 BIM 帶來的工程品質與成本效益',
				hint: '有標準化的效益報告格式，業主能理解並認可 BIM 的具體價值'
			},
			{
				id: 'val_4',
				text: '過去 BIM 項目的經驗已整理成組織知識庫（Lesson Learned）',
				hint: '各類型專案的 BIM 最佳實踐有文件化，後續專案可查閱參考'
			}
		]
	}
];

// ── 改進建議 ──
export const IMPROVEMENT_SUGGESTIONS: Record<string, string[]> = {
	policy: [
		'制定組織級 BIM Protocol，明確各階段交付物與責任歸屬',
		'建立符合 ISO 19650 的資訊管理流程文件（AI/OIR/EIR 三層架構）',
		'設定每年一次 BIM 標準審查會議，並指定審查責任人',
		'參考 UK BIM Framework 或 buildingSMART 最新指引更新標準'
	],
	technology: [
		'評估並統一核心 BIM 工具（減少多工具並存的管理與訓練成本）',
		'建立 IFC 匯出驗證流程，確保跨軟體互操作性（建議使用 BIM Collab Zoom）',
		'導入 CDE 平台（推薦 ACC / Procore）集中模型與文件管理',
		'升級硬體配置，評估雲端工作站（如 AWS WorkSpaces）降低本地維護成本'
	],
	process: [
		'制定協調模型整合規範，指定 BIM 協調責任人，設定每週/雙週更新週期',
		'建立碰撞偵測週期報告制度，使用 BCF 格式追蹤問題解決狀態',
		'試行 5D 量估工作流（從 BIM 模型自動生成 BQ），評估節省工時效益',
		'制定變更管理 SOP，確保每次設計變更都觸發模型更新流程'
	],
	people: [
		'設立 BIM 協調師（BIM Coordinator）正式職缺，或指定兼職並給予正式授權',
		'制定年度 BIM 訓練計畫，涵蓋軟體操作（工具層）與 ISO 流程（標準層）',
		'安排管理層 BIM 效益簡報（每季一次），建立由上而下的支持文化',
		'建立 BIM 技能認定機制（如內部認證或外部考試補助），激勵人員進修'
	],
	data: [
		'制定統一命名規範（建議採用 BS EN ISO 19650-1 附錄 A 命名架構）',
		'在 BIM 模型中加入設施管理所需的資產屬性集（Pset_ManufacturerType 等）',
		'建立模型品質驗證 Checklist（LOD / LOI / 命名 / 分類），整合到交付流程',
		'評估與 CAFM / CMMS 系統的資料移交流程，設計 COBie 或 API 對接方案'
	],
	value: [
		'選定 2-3 個具代表性的 KPI 開始追蹤（碰撞偵測率、RFI 數量、圖面返工率）',
		'整理過去 2-3 個 BIM 專案效益案例，形成公司標準效益說帖（用於業主提案）',
		'建立專案回顧（Retrospective）機制，每個 BIM 專案結束後整理 Lesson Learned',
		'制定 BIM ROI 計算方法論，將隱性效益（溝通時間減少等）納入量化框架'
	]
};

// ── 計算結果 ──
export function calculateResults(answers: Record<string, number>): AssessmentResult {
	const dimensionResults: Record<string, DimensionResult> = {};

	DIMENSIONS.forEach((dim) => {
		const rawScore = dim.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
		const maxScore = dim.questions.length * 4;
		const avgScore = rawScore / dim.questions.length;

		dimensionResults[dim.id] = {
			id: dim.id,
			name: dim.name,
			rawScore,
			maxScore,
			avgScore: Math.round(avgScore * 10) / 10
		};
	});

	const totalScore = Object.values(dimensionResults).reduce((sum, d) => sum + d.rawScore, 0);
	const maxScore = Object.values(dimensionResults).reduce((sum, d) => sum + d.maxScore, 0);
	const percentage = Math.round((totalScore / maxScore) * 100);

	// 將百分比映射到 0-96 分的評級範圍
	const mappedScore = Math.round((totalScore / maxScore) * 96);

	const foundLevel = MATURITY_LEVELS.find(
		(l) => mappedScore >= l.minScore && mappedScore <= l.maxScore
	);
	const level = foundLevel?.level ?? 0;

	return {
		level,
		totalScore,
		maxScore,
		percentage,
		dimensions: dimensionResults
	};
}
