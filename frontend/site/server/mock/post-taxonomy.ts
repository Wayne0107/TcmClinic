import type { BlogCategorySlug } from '#shared/utils/blog'

export interface PostTaxonomy {
  category: BlogCategorySlug
  tags: string[]
}

/**
 * 現有文章的分類與標籤。
 * posts.json 只保存文章本體；分類選單上線時在此補齊，避免改動既有文章內容與網址。
 */
export const postTaxonomy: Record<string, PostTaxonomy> = {
  'weight-loss-plateau-rebound': { category: 'weight-loss', tags: ['平台期', '防復胖'] },
  'weight-loss-diet-exercise-sleep': {
    category: 'weight-loss',
    tags: ['飲食', '運動', '睡眠'],
  },
  'skin-problems-root-causes': { category: 'skin', tags: ['皮膚問題', '體質調理'] },
  'four-examinations-diagnosis': { category: 'lifestyle', tags: ['四診合參', '辨證論治'] },
  'tcm-wellness-daily-care': { category: 'lifestyle', tags: ['養生', '日常調理'] },
  'persistent-vulvar-itch-lichen-sclerosus-lesion-language-guide': {
    category: 'gynecology',
    tags: ['外陰痕癢', '硬化性苔癬'],
  },
  'lam-tin-beauty-breastfeeding-facial-products-baby-contact-map': {
    category: 'beauty',
    tags: ['哺乳期', '面部護理'],
  },
  'lam-tin-online-grocery-substitution-healthy-meal-unboxing': {
    category: 'digestion',
    tags: ['健康餐單', '飲食管理'],
  },
  'postpartum-fever-endometritis-wound-uti-source-board': {
    category: 'postnatal',
    tags: ['產後發燒', '求醫警號'],
  },
  'cosmetic-acupuncture-single-use-needle-opening-disposal-sharps': {
    category: 'beauty',
    tags: ['美容針', '感染控制'],
  },
  'kwun-tong-warehouse-heat-herbal-tea-toolbox-talk': {
    category: 'lifestyle',
    tags: ['暑熱', '涼茶'],
  },
  'postpartum-painful-bowel-bleeding-piles-fissure-three-receipts': {
    category: 'postnatal',
    tags: ['產後便秘', '痔瘡', '肛裂'],
  },
  'lemon-juice-herbal-face-mask-phototoxic-burn-risk': {
    category: 'beauty',
    tags: ['中藥面膜', '光毒性皮炎'],
  },
  'postpartum-dizziness-heart-racing-anemia-three-height-record': {
    category: 'postnatal',
    tags: ['產後貧血', '頭暈'],
  },
  'postpartum-belly-binding-hernia-reflux-breathing-fitting-test': {
    category: 'postnatal',
    tags: ['產後扎肚', '腹直肌'],
  },
  'probiotics-fermented-drinks-skin-tcm-wellness-no-beauty-guarantee': {
    category: 'digestion',
    tags: ['益生菌', '腸道健康'],
  },
  'caregiver-five-minute-break-not-another-task': {
    category: 'lifestyle',
    tags: ['照顧者', '休息'],
  },
  'episiotomy-perineal-tear-postpartum-comfort-ladder': {
    category: 'postnatal',
    tags: ['會陰傷口', '產後復原'],
  },
  'kwun-tong-tcm-heat-rash-versus-heat-illness-lunch-triage': {
    category: 'skin',
    tags: ['熱痱', '中暑'],
  },
  'weight-loss-preserve-muscle-strength-protein-resistance-plan': {
    category: 'weight-loss',
    tags: ['肌力', '蛋白質', '阻力訓練'],
  },
  'perceived-low-milk-supply-baby-weight-data-triangle': {
    category: 'postnatal',
    tags: ['哺乳', '奶量'],
  },
  'lam-tin-tcm-eczema-topical-steroid-use-record-coordination': {
    category: 'skin',
    tags: ['濕疹', '類固醇藥膏'],
  },
  'cold-brew-herbal-tea-office-storage-sample-chain': {
    category: 'digestion',
    tags: ['草本茶', '食品安全'],
  },
  'breastfeeding-periods-ovulation-postpartum-contraception-two-clocks': {
    category: 'postnatal',
    tags: ['哺乳', '產後避孕', '月經'],
  },
  'dry-dark-lips-lip-balm-licking-toothpaste-tcm-beauty-map': {
    category: 'beauty',
    tags: ['嘴唇乾燥', '唇部護理'],
  },
  'lam-tin-three-generation-home-shift-sleep-floor-plan': {
    category: 'lifestyle',
    tags: ['睡眠', '家庭健康'],
  },
  'postpartum-urinary-retention-leakage-bathroom-function-chart': {
    category: 'postnatal',
    tags: ['產後尿漏', '盆底肌'],
  },
  'kwun-tong-gym-workout-acne-beauty-sports-bag-audit': {
    category: 'beauty',
    tags: ['暗瘡', '運動護膚'],
  },
  'kwun-tong-commute-food-cues-five-stops-hunger': {
    category: 'digestion',
    tags: ['飲食習慣', '飢餓感'],
  },
}
