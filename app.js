// PocketFlow - Smart Expense Tracker for Pixel 10 Pro Fold
// State & Storage Configuration

const STORAGE_KEY = 'pocketflow_transactions_v1';
const RECURRING_KEY = 'pocketflow_recurring_v1';
const CUSTOM_CATEGORIES_KEY = 'pocketflow_custom_categories_v1';
const THEME_KEY = 'pocketflow_theme_v1';
const PALETTE_KEY = 'pocketflow_palette_v1';
const CURRENCY_KEY = 'pocketflow_currency_v1';
const FX_RATES_KEY = 'pocketflow_fx_rates_v1';
const FX_UPDATED_AT_KEY = 'pocketflow_fx_updated_at_v1';
const LANG_KEY = 'pocketflow_lang_v1';
const DEFAULT_CURR_KEY = 'pocketflow_default_currency';
const GDRIVE_CLIENT_ID_KEY = 'pocketflow_gdrive_client_id';
const GDRIVE_LAST_BACKUP_KEY = 'pocketflow_gdrive_last_backup';
const GDRIVE_TOKEN_KEY = 'pocketflow_gdrive_token';
const GDRIVE_TOKEN_EXPIRES_KEY = 'pocketflow_gdrive_token_expires';
const GDRIVE_USER_EMAIL_KEY = 'pocketflow_gdrive_user_email';
const GDRIVE_CONNECTED_KEY = 'pocketflow_gdrive_connected';
const GDRIVE_LAST_REVISION_KEY = 'pocketflow_gdrive_last_revision';
const DEVICE_ID_KEY = 'pocketflow_device_id';
const SAFETY_SNAPSHOT_KEY = 'pocketflow_safety_snapshot_v1';
const DEFAULT_GDRIVE_CLIENT_ID = '592001205133-6f41prs5p41s92e61pae5eb34rs05as2.apps.googleusercontent.com';

// Google Drive Auth State (Access Token kept strictly in memory)
let gdriveTokenClient = null;
let gdriveAccessToken = null;
let gdriveTokenExpiresAt = 0;
try {
  localStorage.removeItem(GDRIVE_TOKEN_KEY);
  localStorage.removeItem(GDRIVE_TOKEN_EXPIRES_KEY);
} catch (_) {}

// Supported Currencies
const CURRENCIES = {
  USD: { symbol: '$', name: { en: 'US Dollar', 'zh-TW': '美元' } },
  TWD: { symbol: 'NT$', name: { en: 'New Taiwan Dollar', 'zh-TW': '新台幣' } },
  JPY: { symbol: '¥', name: { en: 'Japanese Yen', 'zh-TW': '日圓' } },
  EUR: { symbol: '€', name: { en: 'Euro', 'zh-TW': '歐元' } },
  KRW: { symbol: '₩', name: { en: 'South Korean Won', 'zh-TW': '韓元' } },
  HKD: { symbol: 'HK$', name: { en: 'Hong Kong Dollar', 'zh-TW': '港幣' } },
  GBP: { symbol: '£', name: { en: 'British Pound', 'zh-TW': '英鎊' } }
};

// Reference Exchange Rates per 1 USD (used for offline multi-currency aggregation)
const DEFAULT_FX_RATES = {
  USD: 1,
  TWD: 32.5,
  JPY: 154,
  EUR: 0.92,
  KRW: 1390,
  HKD: 7.78,
  GBP: 0.79
};

// Bilingual Localization Dictionary
const I18N = {
  en: {
    appTitle: 'PocketFlow - Smart Expense Tracker',
    appSubtitle: 'Foldable Expense Tracker',
    screenModeDual: 'Dual-Pane Mode (Unfolded)',
    screenModeSingle: 'Single-Pane Mode (Folded)',
    
    // Demo Banner
    demoBannerTag: 'Demo Preview',
    demoBannerText: '💡 Currently displaying <strong>sample demo data</strong> for preview. All your ledger data is stored safely on your local device.',
    demoBannerClearBtn: '✨ Clear & Start My Private Ledger',

    // Recurring Banner
    recurringAlertText: (count, items) => `${count} recurring item${count > 1 ? 's' : ''} due this month (${items})`,
    applyRecurringBtn: 'Post All Now',

    // Balance Card
    monthlyBalance: 'Monthly Balance (Net Savings)',
    balanceHealthy: 'Healthy ✨',
    balanceDeficit: 'Deficit Alert ⚠️',
    totalIncome: 'Total Income',
    totalExpense: 'Total Expense',

    // Donut Chart
    categoryBreakdown: 'Category Breakdown',
    tabExpense: 'Expense',
    tabIncome: 'Income',
    donutCenterExp: 'Total Expense',
    donutCenterInc: 'Total Income',
    donutCenterAll: 'All Categories',
    donutCenterPct: 'Share',
    donutNoData: 'No data for this month',

    // Savings Rate Card
    savingsRateTitle: 'Monthly Savings Rate',
    savingsRateLabel: (rate, sym, amount) => `${rate}% (Net ${sym} ${amount})`,
    manageRecurringBtn: 'Manage Recurring',

    // Feed / Filter
    searchPlaceholder: 'Search records or notes...',
    filterAll: 'All',
    filterExpense: 'Expenses Only',
    filterIncome: 'Income Only',
    emptyTitle: 'No transaction records yet',
    emptyDesc: "Tap the '+' button below to add your first transaction!",
    today: 'Today',
    yesterday: 'Yesterday',
    dailyExpense: (sym, amt) => `Daily Expense ${sym} ${amt}`,
    recurringBadge: 'Recurring',

    // Floating Add
    quickAdd: 'Quick Add',

    // Add/Edit Modal
    modalNewTitle: 'New Transaction',
    modalEditTitle: 'Edit Transaction',
    modalExpenseTab: 'Expense -',
    modalIncomeTab: 'Income +',
    amountLabel: 'Select Currency & Enter Amount',
    descLabel: 'Description / Title (Optional)',
    descHint: '(Smart autocomplete enabled)',
    descPlaceholder: 'e.g., Latte, Groceries, Metro...',
    categoryLabel: 'Select Category',
    dateLabel: 'Date',
    saveTransaction: 'Save Transaction',
    saveExpense: 'Save Expense',
    saveIncome: 'Save Income',
    updateTransaction: 'Update Transaction',
    updateExpense: 'Update Expense',
    updateIncome: 'Update Income',
    calcToggleShow: 'Show Calculator',
    calcToggleHide: 'Hide Calculator',
    calcDivZero: '⚠️ Cannot divide by 0',
    calcInvalidExpr: '⚠️ Invalid calculation',
    amountMustBePositive: '⚠️ Please enter a valid amount greater than 0',
    calcKeypadSave: 'Save',
    editTxBtn: 'Edit',
    deleteTxBtn: 'Delete',

    // Recurring in Add Modal
    modalRecTitle: 'Recurring Transaction',
    modalRecDesc: 'Auto-repeat every month or week',
    modalRecNo: 'No',
    modalRecYes: 'Yes',
    modalRecFreqLabel: 'Frequency',
    modalRecFreqMonthly: 'Monthly',
    modalRecFreqWeekly: 'Weekly',
    modalRecDayLabelMonthly: 'Repeat Day (1-31)',
    modalRecDayLabelWeekly: 'Day of Week',
    modalRecDayLabel: 'Repeat Day (1-31)',
    modalRecHelpText: '💡 Automatically creates a recurring rule. Future due dates will alert you automatically.',
    recQuickAddTip: '💡 You can now set recurring transactions directly inside Quick Add!',
    recQuickAddBtn: '+ Quick Add',
    recToggleAddBtn: '+ Add Rule',
    recToggleHideBtn: 'Hide Form',
    recListCount: (n) => (n === 1 ? '1 Recurring Rule' : `${n} Recurring Rules`),

    // Custom Categories
    manageCustomCatBtn: '+ Custom / Manage',
    customCatAddTile: 'Custom',
    settingsCustomCatTitle: 'Custom Categories',
    settingsOpenCatLabel: 'Manage',
    settingsCustomCatDesc: 'Create your own expense or income categories with custom names, emojis, and colors.',
    customCatModalTitle: 'Custom Categories',
    customCatModalDesc: 'Add, edit, or remove your own custom categories',
    customCatFormNew: '+ New Custom Category',
    customCatFormEdit: '✏️ Edit Custom Category',
    customCatNameLabel: 'Category Name',
    customCatNamePlaceholder: 'e.g., Haircut, Pets, Souvenirs',
    customCatIconLabel: 'Icon (Emoji)',
    customCatColorLabel: 'Color',
    customCatSubmitAdd: 'Add Category',
    customCatSubmitUpdate: 'Update Category',
    customCatListHeading: 'Your Custom Categories',
    customCatCount: (n) => `${n} custom`,
    customCatEmpty: 'No custom categories yet. Create one above!',
    customCatUsedCount: (n) => (n === 1 ? '1 record' : `${n} records`),
    customCatUnused: 'Unused',
    customCatNameRequired: '⚠️ Please enter a category name',
    customCatDuplicateName: '⚠️ A category with this name already exists',
    customCatAddedToast: (name) => `Added category "${name}"`,
    customCatUpdatedToast: (name) => `Updated category "${name}"`,
    customCatDeletedToast: (name) => `Deleted category "${name}"`,
    customCatDeleteTitle: 'Delete Custom Category',
    customCatDeleteConfirm: (name, count, fallbackName) => `Category "${name}" is used by ${count} record${count > 1 ? 's' : ''}.\nDeleting it will move those records to "${fallbackName}". Continue?`,

    // Recurring Modal
    recurringModalTitle: 'Recurring Transactions',
    recurringModalDesc: 'Automatically track monthly fixed expenses (Rent, Subscriptions, Salary)',
    addRecurringTitle: '+ Add Recurring Item',
    editRecurringTitle: '✏️ Edit Recurring Item',
    recTitlePlaceholder: 'Item name (e.g. Rent)',
    recAmountPlaceholder: 'Amount',
    recTypeExpense: 'Expense (-)',
    recTypeIncome: 'Income (+)',
    recFreqMonthly: 'Monthly',
    recFreqWeekly: 'Weekly',
    recDayLabel: 'Day',
    recDayLabelMonthly: 'Day',
    recDayLabelWeekly: 'Every',
    recDaySuffix: 'of month',
    recDaySuffixMonthly: 'of month',
    recDaySuffixWeekly: '',
    recDayPlaceholder: '1-31',
    recScheduleHeading: 'Repeat Schedule',
    recNameFieldLabel: 'Item Name',
    recAmountFieldLabel: 'Amount',
    recTypeFieldLabel: 'Type',
    recCatFieldLabel: 'Category',
    recFreqFieldLabel: 'Frequency',
    weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    addRecurringBtn: 'Add to Recurring List',
    updateRecurringBtn: 'Update Recurring Item',
    cancelEditBtn: 'Cancel',
    noRecurringRules: 'No recurring items configured yet',
    recurringItemSub: (day, type, freq = 'monthly') => {
      const typeStr = type === 'expense' ? 'Expense' : 'Income';
      if (freq === 'weekly') {
        const weekdays = { 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday', 7: 'Sunday' };
        const wName = weekdays[day] || `Day ${day}`;
        return `Every ${wName} · ${typeStr}`;
      }
      return `Day ${day} each month · ${typeStr}`;
    },

    // Settings Modal
    settingsTitle: 'Settings & Data Backup',
    settingsRecTitle: 'Fixed Recurring Items',
    settingsOpenRecLabel: 'Manage Rules',
    settingsRecDesc: 'Configure monthly subscriptions, rent, and recurring income. Future due items can be posted in batch.',
    aiExportTitle: 'Export for AI Financial Review',
    aiExportDesc: "Formats this month's <strong>totals, category breakdown, savings rate, and items</strong> into a prompt. Paste directly into Gemini or ChatGPT for financial advice!",
    copyAiPromptBtn: 'Copy AI Financial Prompt',
    copyAiSuccess: '✅ Copied! Ready to paste into Gemini or ChatGPT',

    // Google Drive Backup
    gdriveTitle: 'Google Drive Backup',
    gdriveDesc: 'Securely sync and backup your ledger to your personal Google Drive with strict privacy (only accesses PocketFlow backup files).',
    gdriveBackupBtn: 'Backup Now',
    gdriveRestoreBtn: 'Restore from Drive',
    gdriveToggleConfig: 'Google Client ID Settings',
    gdriveClientIdLabel: 'Google OAuth 2.0 Client ID:',
    gdriveSaveClientIdBtn: 'Save',
    gdriveGuideTitle: 'How to get your Client ID:',
    gdriveGuideStep1: '1. Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener" class="text-indigo-500 underline font-medium">Google Cloud Console</a> and create or select a project.',
    gdriveGuideStep2: '2. Enable Google Drive API, then go to APIs & Services > Credentials > Create OAuth client ID (Web application).',
    gdriveGuideStep3: '3. In "Authorized JavaScript origins", add <code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">https://janetkuo.github.io</code> and <code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">http://localhost:8080</code>.',
    gdriveStatusDisconnected: 'Not Connected',
    gdriveStatusConnected: 'Connected',
    gdriveStatusNeedConfig: 'Client ID Needed',
    gdriveDisconnectBtn: 'Disconnect',
    gdriveDisconnectConfirm: 'Are you sure you want to disconnect Google Drive?',
    gdriveLastBackup: (time) => `Last backup: ${time}`,
    gdriveNoBackup: 'No cloud backup yet',
    gdriveMissingClientId: 'Please enter and save your Google OAuth Client ID first.',
    gdriveSavedClientId: '✅ Client ID saved successfully!',
    gdriveLibraryLoading: 'Google Identity Service is loading, please try again in a moment.',
    gdriveBackingUp: 'Backing up...',
    gdriveRestoring: 'Restoring...',
    gdriveBackupSuccess: '🎉 Successfully backed up to Google Drive!',
    gdriveBackupError: (err) => `Failed to backup to Google Drive: ${err}`,
    gdriveRestoreNotFound: 'No PocketFlow backup file found in your Google Drive.',
    gdriveRestoreConfirm: (date, count) => `Found cloud backup from ${date} (${count} transactions).\nDo you want to restore and replace current data?`,
    gdriveRestoreSuccess: '🎉 Data restored from Google Drive successfully!',
    gdriveRestoreError: (err) => `Failed to restore from Google Drive: ${err}`,
    gdriveOverwriteConfirm: (cloudDate) => `A newer backup (${cloudDate}) exists on Google Drive from another session.\nDo you want to overwrite it with this device's data?`,
    gdriveDemoBackupBlocked: 'Cannot backup sample demo data to Google Drive. Clear demo data or restore from cloud first.',
    gdriveEmptyBackupConfirm: 'Your local ledger is currently empty (0 transactions).\nAre you sure you want to overwrite Google Drive with an empty ledger?',
    gdriveConflictTitle: 'Cloud Backup Conflict Detected',
    gdriveConflictDetail: ({ cloudDate, cloudCount, cloudLatest, cloudSource, localCount, localLatest, localSync }) =>
      `Cloud backup (${cloudSource}): ${cloudCount} transactions (latest: ${cloudLatest || '-'}), updated ${cloudDate}.\nThis device: ${localCount} transactions (latest: ${localLatest || '-'}), last synced ${localSync || 'never'}.\n\nOverwrite the cloud backup with this device's data?`,
    gdriveConflictSameDevice: 'same device',
    gdriveConflictOtherDevice: 'another device',
    gdriveOverwriteConfirmBtn: 'Overwrite Cloud',
    gdriveOverwriteCancelBtn: 'Cancel (Restore First)',
    gdriveCloudNewerNotice: '⚠️ A newer backup exists on Google Drive. Restore first before backing up on this device.',
    gdriveHistoryBtn: 'Cloud Version History',
    gdriveHistoryTitle: 'Recent Cloud Versions',
    gdriveHistoryLoading: 'Loading versions...',
    gdriveHistoryEmpty: 'No version history available yet.',
    gdriveHistoryCurrent: 'Current',
    gdriveHistoryRestoreBtn: 'Restore',
    gdriveHistoryLoadError: (err) => `Failed to load version history: ${err}`,
    closeBtn: 'Close',
    gdriveClientIdPlaceholder: 'Using built-in default (optional custom Client ID)',

    backupTitle: 'Backup & Transfer',
    backupDesc: 'Download backup files to keep in cloud storage or restore easily when switching devices:',
    exportJsonBtn: 'Export JSON Backup',
    exportCsvBtn: 'Export CSV Sheet',
    importJsonBtn: 'Import & Restore (JSON)',

    clearDataTitle: 'Clear All Data (Start Fresh)',
    clearDataDesc: 'One-click reset to start your own completely blank, private ledger (clears all transactions & recurring settings).',
    clearDataBtn: 'Clear All Data',
    clearConfirm: 'Are you sure you want to clear all records and recurring rules? You will start with a fresh, private ledger!',

    reloadDemoBtn: 'Reload Demo Sample Data',
    reloadDemoConfirm: (txCount, recCount) => `You currently have ${txCount} transactions and ${recCount} recurring rules.\nLoading sample demo data will replace your local ledger (a quick restore snapshot will be saved first).\nContinue?`,
    reloadDemoConfirmBtn: 'Load Demo Data',
    importConfirm: (count) => `Successfully read backup file with ${count} transactions.\nDo you want to import and replace current data?`,
    importDemoWarning: '\n\n⚠️ Note: This file was exported in Demo Preview mode.',
    importSuccess: '🎉 Data restored successfully!',
    importInvalid: 'Invalid backup file format.',
    importError: 'Failed to parse JSON file.',
    safetySnapshotTitle: 'Pre-Overwrite Safety Snapshot',
    safetySnapshotDesc: (time, count) => `Saved ${time} (${count} transactions) before your last reset, import, or restore.`,
    safetySnapshotRestoreBtn: 'Restore Snapshot Before Last Change',
    safetySnapshotRestoreConfirm: (time, count) => `Restore your pre-overwrite snapshot from ${time} (${count} transactions)?`,
    safetySnapshotRestored: '✅ Restored pre-overwrite snapshot!',

    pwaUpdateText: 'New version ready! Tap to update',
    pwaUpdateBtn: 'Update Now',

    paletteSettingsTitle: 'Appearance & Morandi Palette',
    paletteSettingsDesc: 'Choose your preferred Morandi color theme. Changes apply instantly:',
    paletteActiveBadge: 'Active',

    fxSettingsTitle: 'Primary Currency & Reference FX',
    fxSettingsDesc: 'Foreign-currency transactions snapshot the rate on entry and convert to your primary currency in totals and charts.',
    fxUsingDefault: 'Using built-in reference rates',
    fxUsingCustom: 'Using custom reference rates',
    fxLastUpdated: (time) => `Updated: ${time}`,
    fxSyncBtn: 'Update Rates',
    fxSyncingBtn: 'Updating...',
    fxSyncSuccess: '✅ Reference exchange rates updated!',
    fxSyncError: '⚠️ Could not fetch latest rates (still using saved offline rates).',
    fxToggleRates: 'Edit Reference Rates (vs 1 USD)',
    fxResetRates: 'Reset Defaults',
    fxSaveRates: 'Save Rates',
    fxSavedRates: '✅ Reference exchange rates saved!',
    fxInvalidRate: '⚠️ Please enter valid positive exchange rates.',

    confirmTitle: 'Confirm Action',
    confirmBtn: 'Confirm',
    cancelBtn: 'Cancel',
    undoBtn: 'Undo',
    deletedTxToast: (name) => `Deleted "${name}"`,
    deletedRecToast: (name) => `Deleted recurring "${name}"`,
    restoredToast: 'Restored',

    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    shortMonths: [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ],
    langSwitchLabel: '繁中'
  },

  'zh-TW': {
    appTitle: 'PocketFlow - 智慧記帳',
    appSubtitle: 'Pixel Fold 智慧記帳',
    screenModeDual: '雙欄大螢幕模式 (展開)',
    screenModeSingle: '單欄手機模式 (閉合)',
    
    // Demo Banner
    demoBannerTag: '展示預覽',
    demoBannerText: '💡 目前畫面為<strong>「公開展示用預設範例」</strong>（非任何人之個人帳本）。所有數據僅安全保存在您自己的手機或電腦本機。',
    demoBannerClearBtn: '✨ 清空並開始我的私密帳本',

    // Recurring Banner
    recurringAlertText: (count, items) => `本月有 ${count} 筆週期收支尚未入帳 (${items})`,
    applyRecurringBtn: '一鍵全數入帳',

    // Balance Card
    monthlyBalance: '本月結餘 (淨儲蓄)',
    balanceHealthy: '盈餘良好 ✨',
    balanceDeficit: '赤字注意 ⚠️',
    totalIncome: '總收入',
    totalExpense: '總支出',

    // Donut Chart
    categoryBreakdown: '分類收支佔比',
    tabExpense: '支出',
    tabIncome: '收入',
    donutCenterExp: '本月總支出',
    donutCenterInc: '本月總收入',
    donutCenterAll: '全部類別',
    donutCenterPct: '佔比',
    donutNoData: '本月尚無資料',

    // Savings Rate Card
    savingsRateTitle: '本月儲蓄率',
    savingsRateLabel: (rate, sym, amount) => `${rate}% (結餘 ${sym} ${amount})`,
    manageRecurringBtn: '管理固定週期收支',

    // Feed / Filter
    searchPlaceholder: '搜尋項目或備註...',
    filterAll: '全部',
    filterExpense: '只看支出',
    filterIncome: '只看收入',
    emptyTitle: '目前沒有記帳紀錄',
    emptyDesc: '點擊下方「+」按鈕，立即記錄第一筆消費！',
    today: '今天',
    yesterday: '昨天',
    dailyExpense: (sym, amt) => `日支出 ${sym} ${amt}`,
    recurringBadge: '週期',

    // Floating Add
    quickAdd: '快速記帳',

    // Add/Edit Modal
    modalNewTitle: '新增收支',
    modalEditTitle: '編輯收支紀錄',
    modalExpenseTab: '支出 -',
    modalIncomeTab: '收入 +',
    amountLabel: '選擇幣別與輸入金額',
    descLabel: '備註 / 項目名稱 (選填)',
    descHint: '(支援智慧自動填入)',
    descPlaceholder: '例如：拿鐵、全聯、捷運...',
    categoryLabel: '選擇類別',
    dateLabel: '消費日期',
    saveTransaction: '儲存紀錄',
    saveExpense: '儲存支出',
    saveIncome: '儲存收入',
    updateTransaction: '更新紀錄',
    updateExpense: '更新支出',
    updateIncome: '更新收入',
    calcToggleShow: '顯示計算機',
    calcToggleHide: '收合計算機',
    calcDivZero: '⚠️ 除數不能為 0',
    calcInvalidExpr: '⚠️ 計算式有誤',
    amountMustBePositive: '⚠️ 請輸入大於 0 的有效金額',
    calcKeypadSave: '儲存',
    editTxBtn: '編輯',
    deleteTxBtn: '刪除',

    // Recurring in Add Modal
    modalRecTitle: '固定週期收支 (Recurring)',
    modalRecDesc: '每月或每週固定重複記錄',
    modalRecNo: '否',
    modalRecYes: '是',
    modalRecFreqLabel: '週期頻率',
    modalRecFreqMonthly: '每月固定',
    modalRecFreqWeekly: '每週固定',
    modalRecDayLabelMonthly: '每月固定日 (1-31)',
    modalRecDayLabelWeekly: '每週固定日 (星期幾)',
    modalRecDayLabel: '每月固定日 (1-31)',
    modalRecHelpText: '💡 將同步建立固定週期規則，未來的扣款日系統會自動提醒與對帳。',
    recQuickAddTip: '💡 現在可以直接在「快速記帳」中開啟週期設定！',
    recQuickAddBtn: '+ 快速記帳',
    recToggleAddBtn: '+ 新增規則',
    recToggleHideBtn: '收合表單',
    recListCount: (n) => `已設定 ${n} 筆固定收支`,

    // Custom Categories
    manageCustomCatBtn: '+ 自訂 / 管理',
    customCatAddTile: '自訂類別',
    settingsCustomCatTitle: '自訂類別管理',
    settingsOpenCatLabel: '管理類別',
    settingsCustomCatDesc: '自由建立專屬的支出或收入類別，自訂名稱、Emoji 圖示與代表色，圖表與雲端備份同步支援。',
    customCatModalTitle: '自訂類別管理',
    customCatModalDesc: '新增、編輯或管理你的專屬支出與收入類別',
    customCatFormNew: '+ 新增自訂類別',
    customCatFormEdit: '✏️ 編輯自訂類別',
    customCatNameLabel: '類別名稱',
    customCatNamePlaceholder: '例如：剪頭髮、寵物、伴手禮',
    customCatIconLabel: '圖示 (Emoji)',
    customCatColorLabel: '代表色',
    customCatSubmitAdd: '新增類別',
    customCatSubmitUpdate: '更新類別',
    customCatListHeading: '已建立的自訂類別',
    customCatCount: (n) => `共 ${n} 個自訂類別`,
    customCatEmpty: '尚未建立自訂類別，上方表單可立即新增！',
    customCatUsedCount: (n) => `${n} 筆紀錄`,
    customCatUnused: '尚未使用',
    customCatNameRequired: '⚠️ 請輸入類別名稱',
    customCatDuplicateName: '⚠️ 已經有相同名稱的類別了',
    customCatAddedToast: (name) => `已新增自訂類別「${name}」`,
    customCatUpdatedToast: (name) => `已更新自訂類別「${name}」`,
    customCatDeletedToast: (name) => `已刪除類別「${name}」`,
    customCatDeleteTitle: '刪除自訂類別',
    customCatDeleteConfirm: (name, count, fallbackName) => `「${name}」目前有 ${count} 筆交易或週期規則使用。\n刪除後這些紀錄將自動歸類至「${fallbackName}」，確定要刪除嗎？`,

    // Recurring Modal
    recurringModalTitle: '固定週期收支 (Recurring)',
    recurringModalDesc: '自動追蹤每月固定開銷 (房租、串流訂閱、薪資)',
    addRecurringTitle: '+ 新增固定收支項目',
    editRecurringTitle: '✏️ 編輯固定收支項目',
    recTitlePlaceholder: '項目名稱 (如: 房租)',
    recAmountPlaceholder: '金額',
    recTypeExpense: '支出 (-)',
    recTypeIncome: '收入 (+)',
    recFreqMonthly: '每月固定',
    recFreqWeekly: '每週固定',
    recDayLabel: '每月',
    recDayLabelMonthly: '每月',
    recDayLabelWeekly: '每週',
    recDaySuffix: '號',
    recDaySuffixMonthly: '號',
    recDaySuffixWeekly: '',
    recDayPlaceholder: '1-31',
    recScheduleHeading: '扣款/入帳週期',
    recNameFieldLabel: '項目名稱',
    recAmountFieldLabel: '金額',
    recTypeFieldLabel: '收支類型',
    recCatFieldLabel: '分類項目',
    recFreqFieldLabel: '週期頻率',
    weekdays: ['星期一 (週一)', '星期二 (週二)', '星期三 (週三)', '星期四 (週四)', '星期五 (週五)', '星期六 (週六)', '星期日 (週日)'],
    addRecurringBtn: '加入定期清單',
    updateRecurringBtn: '更新定期項目',
    cancelEditBtn: '取消',
    noRecurringRules: '目前沒有設定定期項目',
    recurringItemSub: (day, type, freq = 'monthly') => {
      const typeStr = type === 'expense' ? '支出' : '收入';
      if (freq === 'weekly') {
        const weekdays = { 1: '週一', 2: '週二', 3: '週三', 4: '週四', 5: '週五', 6: '週六', 7: '週日' };
        const wName = weekdays[day] || `週 ${day}`;
        return `每${wName} · ${typeStr}`;
      }
      return `每月 ${day} 號 · ${typeStr}`;
    },

    // Settings Modal
    settingsTitle: '設定與資料備份',
    settingsRecTitle: '固定週期收支規則',
    settingsOpenRecLabel: '管理規則',
    settingsRecDesc: '設定每月固定支出（房租、訂閱）或固定薪資收入，到期自動提醒入帳。',
    aiExportTitle: '打包丟給 AI 財務分析',
    aiExportDesc: '自動將本月份的<strong>收支總額、分類佔比、儲蓄率與明細清單</strong>整理成專業 Markdown 提示詞，複製後可直接貼給 Gemini 或 ChatGPT 進行財務健檢與省錢建議！',
    copyAiPromptBtn: '複製本月 AI 分析提示詞',
    copyAiSuccess: '✅ 已複製！可直接貼給 Gemini 或 ChatGPT',

    // Google Drive Backup
    gdriveTitle: 'Google 雲端硬碟備份',
    gdriveDesc: '安全地將帳本備份至個人的 Google 雲端硬碟（採用最小權限，僅存取 PocketFlow 備份檔，極致保護隱私）。',
    gdriveBackupBtn: '立即備份到雲端',
    gdriveRestoreBtn: '從雲端硬碟還原',
    gdriveToggleConfig: 'Google Client ID 設定',
    gdriveClientIdLabel: 'Google OAuth 2.0 Client ID：',
    gdriveSaveClientIdBtn: '儲存',
    gdriveGuideTitle: '如何取得您的 Client ID：',
    gdriveGuideStep1: '1. 前往 <a href="https://console.cloud.google.com/" target="_blank" rel="noopener" class="text-indigo-500 underline font-medium">Google Cloud Console</a> 建立或選擇專案。',
    gdriveGuideStep2: '2. 啟用 Google Drive API，並於「API 與服務 > 憑證」建立「OAuth 2.0 用戶端 ID（網頁應用程式）」。',
    gdriveGuideStep3: '3. 於「已授權的 JavaScript 來源」填入 <code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">https://janetkuo.github.io</code> 與 <code class="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">http://localhost:8080</code>。',
    gdriveStatusDisconnected: '未連接',
    gdriveStatusConnected: '已連接',
    gdriveStatusNeedConfig: '尚未設定 Client ID',
    gdriveDisconnectBtn: '中斷連結',
    gdriveDisconnectConfirm: '確定要中斷與 Google 雲端硬碟的連結嗎？',
    gdriveLastBackup: (time) => `最後備份：${time}`,
    gdriveNoBackup: '尚無雲端備份',
    gdriveMissingClientId: '請先於下方輸入並儲存您的 Google OAuth Client ID。',
    gdriveSavedClientId: '✅ Client ID 儲存成功！',
    gdriveLibraryLoading: 'Google 認證服務載入中，請稍候重試。',
    gdriveBackingUp: '備份上傳中...',
    gdriveRestoring: '下載還原中...',
    gdriveBackupSuccess: '🎉 成功備份至 Google 雲端硬碟！',
    gdriveBackupError: (err) => `備份至 Google 雲端硬碟失敗：${err}`,
    gdriveRestoreNotFound: '在您的 Google 雲端硬碟中找不到 PocketFlow 備份檔案。',
    gdriveRestoreConfirm: (date, count) => `找到雲端備份檔（日期：${date}，包含 ${count} 筆交易紀錄）。\n確定要還原並覆蓋目前紀錄嗎？`,
    gdriveRestoreSuccess: '🎉 已成功自 Google 雲端硬碟還原資料！',
    gdriveRestoreError: (err) => `自 Google 雲端硬碟還原失敗：${err}`,
    gdriveOverwriteConfirm: (cloudDate) => `雲端已有更新的備份（${cloudDate}），可能是由其他裝置上傳。\n確定要以目前裝置的資料覆蓋雲端備份嗎？`,
    gdriveDemoBackupBlocked: '目前為展示範例資料，禁止直接備份覆蓋雲端正式帳本。請先清空範例或從雲端還原。',
    gdriveEmptyBackupConfirm: '目前本機帳本為空（0 筆交易）。\n確定要用空白帳本覆蓋 Google 雲端硬碟備份嗎？',
    gdriveConflictTitle: '偵測到雲端有其他更新',
    gdriveConflictDetail: ({ cloudDate, cloudCount, cloudLatest, cloudSource, localCount, localLatest, localSync }) =>
      `雲端備份（${cloudSource}）：共 ${cloudCount} 筆交易（最新紀錄：${cloudLatest || '-'}），更新於 ${cloudDate}。\n目前裝置：共 ${localCount} 筆交易（最新紀錄：${localLatest || '-'}），上次同步：${localSync || '尚無紀錄'}。\n\n確定要用目前裝置的資料覆蓋雲端備份嗎？`,
    gdriveConflictSameDevice: '同一裝置',
    gdriveConflictOtherDevice: '其他裝置',
    gdriveOverwriteConfirmBtn: '仍要覆蓋雲端',
    gdriveOverwriteCancelBtn: '取消（建議先還原）',
    gdriveCloudNewerNotice: '⚠️ 偵測到 Google 雲端硬碟有較新的備份，建議先從雲端還原後再備份。',
    gdriveHistoryBtn: '瀏覽雲端歷史版本',
    gdriveHistoryTitle: '近期雲端歷史版本',
    gdriveHistoryLoading: '載入歷史版本中...',
    gdriveHistoryEmpty: '尚無可用的雲端歷史版本。',
    gdriveHistoryCurrent: '目前最新',
    gdriveHistoryRestoreBtn: '還原此版',
    gdriveHistoryLoadError: (err) => `載入歷史版本失敗：${err}`,
    closeBtn: '關閉',
    gdriveClientIdPlaceholder: '目前使用內建預設（選填：輸入自訂 Client ID）',

    backupTitle: '資料備份與轉移',
    backupDesc: '可下載備份檔保存至雲端硬碟，或在電腦與手機換機時無痛匯入還原：',
    exportJsonBtn: '匯出 JSON 備份',
    exportCsvBtn: '匯出 CSV 試算表',
    importJsonBtn: '選擇檔案匯入還原 (JSON)',

    clearDataTitle: '清空所有紀錄（開始自己的帳本）',
    clearDataDesc: '點擊此處可一鍵清空所有交易紀錄與固定週期收支設定，還原成乾淨的空白帳本。',
    clearDataBtn: '一鍵清空所有紀錄',
    clearConfirm: '確定要清空所有交易紀錄與固定週期收支設定嗎？清空後你將擁有一本完全乾淨的私密帳本！',

    reloadDemoBtn: '重新載入預設範例資料',
    reloadDemoConfirm: (txCount, recCount) => `您目前已有 ${txCount} 筆交易與 ${recCount} 筆固定週期設定。\n載入預設範例資料將會取代目前的本機帳本（系統會先自動保留一份操作前快照）。\n確定要載入範例嗎？`,
    reloadDemoConfirmBtn: '確定載入範例',
    importConfirm: (count) => `成功讀取備份檔！包含 ${count} 筆交易紀錄。\n確定要匯入並覆蓋目前紀錄嗎？`,
    importDemoWarning: '\n\n⚠️ 注意：這份備份檔是在「展示預覽模式」下匯出的範例資料。',
    importSuccess: '🎉 備份還原成功！',
    importInvalid: '檔案格式不正確，找不到交易紀錄。',
    importError: '解析檔案失敗，請確認是有效的 JSON 備份檔。',
    safetySnapshotTitle: '覆蓋前自動快照（誤刪可救回）',
    safetySnapshotDesc: (time, count) => `已自動保留您上次清空、匯入或還原前的帳本（${time}，共 ${count} 筆交易）。`,
    safetySnapshotRestoreBtn: '復原上一次操作前的資料',
    safetySnapshotRestoreConfirm: (time, count) => `確定要還原 ${time} 的操作前快照（共 ${count} 筆交易）嗎？`,
    safetySnapshotRestored: '✅ 已復原操作前的帳本資料！',

    pwaUpdateText: '發現新版本！點擊立即載入最新功能',
    pwaUpdateBtn: '立即更新',

    paletteSettingsTitle: '外觀風格與莫蘭迪色盤',
    paletteSettingsDesc: '挑選您喜愛的莫蘭迪色系，即時換膚且自動保存：',
    paletteActiveBadge: '使用中',

    fxSettingsTitle: '主要幣別與參考匯率',
    fxSettingsDesc: '外幣交易會在記帳當下保存換算匯率快照（不改寫過去月份帳目），總覽與圓餅圖自動換算為主幣別統計。',
    fxUsingDefault: '目前使用內建參考匯率（離線可用）',
    fxUsingCustom: '目前使用自訂參考匯率',
    fxLastUpdated: (time) => `匯率更新時間：${time}`,
    fxSyncBtn: '更新參考匯率',
    fxSyncingBtn: '更新中...',
    fxSyncSuccess: '✅ 已更新最新參考匯率！',
    fxSyncError: '⚠️ 無法連線取得最新匯率，將繼續使用已保存的離線匯率。',
    fxToggleRates: '編輯參考匯率（相對於 1 USD）',
    fxResetRates: '恢復預設值',
    fxSaveRates: '儲存匯率',
    fxSavedRates: '✅ 參考匯率已儲存！',
    fxInvalidRate: '⚠️ 請輸入大於 0 的有效匯率數值。',

    confirmTitle: '確認操作',
    confirmBtn: '確定',
    cancelBtn: '取消',
    undoBtn: '復原',
    deletedTxToast: (name) => `已刪除「${name}」`,
    deletedRecToast: (name) => `已刪除週期項目「${name}」`,
    restoredToast: '已復原',

    months: [
      '1月', '2月', '3月', '4月', '5月', '6月',
      '7月', '8月', '9月', '10月', '11月', '12月'
    ],
    shortMonths: [
      '1月', '2月', '3月', '4月', '5月', '6月',
      '7月', '8月', '9月', '10月', '11月', '12月'
    ],
    langSwitchLabel: 'English'
  }
};

if (typeof window !== 'undefined') {
  window.I18N = I18N;
}

// Curated Morandi & Fresh Pastel Color Palettes
const MORANDI_PALETTES = {
  sage: {
    id: 'sage',
    name: { en: 'Mint & Peach Sage', 'zh-TW': '薄荷粉綠 (主打)' },
    desc: { en: 'Fresh powdery mint & peach, matching new logo', 'zh-TW': '清新薄荷與蜜桃，呼應全新圖示' },
    badge: { en: 'Fresh ⭐', 'zh-TW': '清新 ⭐' },
    primary: '#4EB896',
    primaryDark: '#3DA080',
    primaryRgb: '78 184 150',
    primaryDarkRgb: '61 160 128',
    income: '#3BBF8F',
    incomeRgb: '59 191 143',
    expense: '#F47B89',
    expenseRgb: '244 123 137',
    bgLight: '#F3F7F5',
    bgDark: '#17201D',
    cardDark: '#202B27',
    borderDark: '#2E3D37',
    categories: {
      food: { color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
      housing: { color: '#4DB6AC', bg: 'rgba(77, 182, 172, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      education: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      health: { color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#A877B5', bg: 'rgba(168, 119, 181, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      bonus: { color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
      parttime: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      other_inc: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
    }
  },
  slate: {
    id: 'slate',
    name: { en: 'Glacier Sky Blue', 'zh-TW': '晴空冰川天藍' },
    desc: { en: 'Clear Nordic sky & fjord, crisp & rational', 'zh-TW': '明澈北歐天青，清爽通透理性' },
    badge: { en: 'Sky 🌊', 'zh-TW': '晴空 🌊' },
    primary: '#4B9AE8',
    primaryDark: '#3A82CC',
    primaryRgb: '75 154 232',
    primaryDarkRgb: '58 130 204',
    income: '#3BBF8F',
    incomeRgb: '59 191 143',
    expense: '#F47B89',
    expenseRgb: '244 123 137',
    bgLight: '#F2F6FA',
    bgDark: '#171C22',
    cardDark: '#1F262F',
    borderDark: '#2D3845',
    categories: {
      food: { color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      housing: { color: '#3A82CC', bg: 'rgba(58, 130, 204, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.15)' },
      education: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      health: { color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#6366F1', bg: 'rgba(99, 102, 241, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#3A82CC', bg: 'rgba(58, 130, 204, 0.15)' },
      bonus: { color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
      parttime: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      other_inc: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
    }
  },
  rose: {
    id: 'rose',
    name: { en: 'Blush Coral Peach', 'zh-TW': '蜜桃晨曦櫻粉' },
    desc: { en: 'Soft morning blossom, gentle, clean & romantic', 'zh-TW': '溫柔晨曦櫻花，甜美純淨無泥感' },
    badge: { en: 'Peach 🌸', 'zh-TW': '櫻粉 🌸' },
    primary: '#E87082',
    primaryDark: '#CC5668',
    primaryRgb: '232 112 130',
    primaryDarkRgb: '204 86 104',
    income: '#3BBF8F',
    incomeRgb: '59 191 143',
    expense: '#E87082',
    expenseRgb: '232 112 130',
    bgLight: '#FAF4F5',
    bgDark: '#22191B',
    cardDark: '#2E2225',
    borderDark: '#3E2E32',
    categories: {
      food: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
      housing: { color: '#4DB6AC', bg: 'rgba(77, 182, 172, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#FB7185', bg: 'rgba(251, 113, 133, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      education: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      health: { color: '#F43F5E', bg: 'rgba(244, 63, 94, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#EC4899', bg: 'rgba(236, 72, 153, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      bonus: { color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
      parttime: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      other_inc: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
    }
  },
  ginkgo: {
    id: 'ginkgo',
    name: { en: 'Butter Lemon & Gold', 'zh-TW': '暖陽奶油奶黃' },
    desc: { en: 'Radiant morning sun, energetic & prosperous', 'zh-TW': '明亮晨曦暖陽，元氣滿溢財富感' },
    badge: { en: 'Sunny ☀️', 'zh-TW': '暖陽 ☀️' },
    primary: '#E5A826',
    primaryDark: '#C48B14',
    primaryRgb: '229 168 38',
    primaryDarkRgb: '196 139 20',
    income: '#3BBF8F',
    incomeRgb: '59 191 143',
    expense: '#F47B89',
    expenseRgb: '244 123 137',
    bgLight: '#FAF7EE',
    bgDark: '#201D14',
    cardDark: '#2B261A',
    borderDark: '#3B3423',
    categories: {
      food: { color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
      housing: { color: '#4DB6AC', bg: 'rgba(77, 182, 172, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      education: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      health: { color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      bonus: { color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
      parttime: { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)' },
      other_inc: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
    }
  },
  periwinkle: {
    id: 'periwinkle',
    name: { en: 'Soft Lilac & Lavender', 'zh-TW': '丁香薰衣草紫' },
    desc: { en: 'Ethereal Japanese stationery lilac, dreamy & calm', 'zh-TW': '仙氣日系丁香，夢幻高雅手帳感' },
    badge: { en: 'Lilac 💜', 'zh-TW': '丁香 💜' },
    primary: '#8B7EB8',
    primaryDark: '#7264A0',
    primaryRgb: '139 126 184',
    primaryDarkRgb: '114 100 160',
    income: '#3BBF8F',
    incomeRgb: '59 191 143',
    expense: '#F47B89',
    expenseRgb: '244 123 137',
    bgLight: '#F5F3F9',
    bgDark: '#1D1A24',
    cardDark: '#272331',
    borderDark: '#373245',
    categories: {
      food: { color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
      housing: { color: '#4DB6AC', bg: 'rgba(77, 182, 172, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#A855F7', bg: 'rgba(168, 85, 247, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      education: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      health: { color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#9333EA', bg: 'rgba(147, 51, 234, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      bonus: { color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
      parttime: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      other_inc: { color: '#A855F7', bg: 'rgba(168, 85, 247, 0.15)' }
    }
  },
  pine: {
    id: 'pine',
    name: { en: 'Obsidian Deep Pine', 'zh-TW': '黑曜墨夜深松' },
    desc: { en: 'Rich deep pine & velvet black, dark & luxurious', 'zh-TW': '深邃濃郁墨松，奢華沉穩深色款' },
    badge: { en: 'Deep 🌲', 'zh-TW': '深色 🌲' },
    primary: '#23423B',
    primaryDark: '#19302B',
    primaryRgb: '35 66 59',
    primaryDarkRgb: '25 48 43',
    income: '#4EB896',
    incomeRgb: '78 184 150',
    expense: '#F47B89',
    expenseRgb: '244 123 137',
    bgLight: '#F3F5F4',
    bgDark: '#141A18',
    cardDark: '#1A2320',
    borderDark: '#26332F',
    categories: {
      food: { color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
      drinks: { color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
      groceries: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      transport: { color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
      housing: { color: '#23423B', bg: 'rgba(35, 66, 59, 0.15)' },
      household: { color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
      apparel: { color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
      entertainment: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
      travel: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      education: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      health: { color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
      taxes: { color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
      shopping: { color: '#A877B5', bg: 'rgba(168, 119, 181, 0.15)' },
      goods: { color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
      other_exp: { color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' },
      salary: { color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
      interest: { color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
      invest: { color: '#23423B', bg: 'rgba(35, 66, 59, 0.15)' },
      bonus: { color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
      parttime: { color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
      other_inc: { color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
    }
  }
};

Object.defineProperty(MORANDI_PALETTES, 'taupe', {
  get: () => MORANDI_PALETTES.pine,
  enumerable: false,
  configurable: true
});

// Category Definitions with distinct color palette & icons (defaults to Mint Sage)
const CATEGORIES = {
  expense: [
    { id: 'food', name: { en: 'Food & Dining', 'zh-TW': '餐飲正餐' }, icon: '🍽️', color: '#F47B89', bg: 'rgba(244, 123, 137, 0.15)' },
    { id: 'drinks', name: { en: 'Drinks & Desserts', 'zh-TW': '飲品點心' }, icon: '☕', color: '#E5A826', bg: 'rgba(229, 168, 38, 0.15)' },
    { id: 'groceries', name: { en: 'Groceries', 'zh-TW': '食材生鮮' }, icon: '🛒', color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
    { id: 'transport', name: { en: 'Transportation & Auto', 'zh-TW': '交通行車' }, icon: '🚗', color: '#5A9FE6', bg: 'rgba(90, 159, 230, 0.15)' },
    { id: 'housing', name: { en: 'Housing & Utilities', 'zh-TW': '居住水電' }, icon: '🏠', color: '#4DB6AC', bg: 'rgba(77, 182, 172, 0.15)' },
    { id: 'household', name: { en: 'Household Essentials', 'zh-TW': '生活日用' }, icon: '🧻', color: '#6E8CA0', bg: 'rgba(110, 140, 160, 0.15)' },
    { id: 'apparel', name: { en: 'Apparel & Care', 'zh-TW': '服飾美容' }, icon: '👗', color: '#E87082', bg: 'rgba(232, 112, 130, 0.15)' },
    { id: 'entertainment', name: { en: 'Entertainment', 'zh-TW': '休閒娛樂' }, icon: '🎮', color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' },
    { id: 'travel', name: { en: 'Travel & Vacation', 'zh-TW': '旅遊度假' }, icon: '✈️', color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
    { id: 'education', name: { en: 'Education & Growth', 'zh-TW': '學習進修' }, icon: '📚', color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
    { id: 'health', name: { en: 'Health & Medical', 'zh-TW': '醫療保健' }, icon: '💊', color: '#F26D7D', bg: 'rgba(242, 109, 125, 0.15)' },
    { id: 'taxes', name: { en: 'Taxes & Fees', 'zh-TW': '稅費規費' }, icon: '🧾', color: '#7C7B8A', bg: 'rgba(124, 123, 138, 0.15)' },
    { id: 'shopping', name: { en: 'Tech & Gadgets', 'zh-TW': '3C 數位' }, icon: '📱', color: '#A877B5', bg: 'rgba(168, 119, 181, 0.15)' },
    { id: 'goods', name: { en: 'Shopping & Goods', 'zh-TW': '購物選物' }, icon: '🛍️', color: '#F0945D', bg: 'rgba(240, 148, 93, 0.15)' },
    { id: 'other_exp', name: { en: 'Other Expense', 'zh-TW': '其他支出' }, icon: '✨', color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)' }
  ],
  income: [
    { id: 'salary', name: { en: 'Salary & Wages', 'zh-TW': '薪資收入' }, icon: '💰', color: '#3BBF8F', bg: 'rgba(59, 191, 143, 0.15)' },
    { id: 'interest', name: { en: 'Interest Income', 'zh-TW': '利息收入' }, icon: '🏦', color: '#4B9AE8', bg: 'rgba(75, 154, 232, 0.15)' },
    { id: 'invest', name: { en: 'Investments', 'zh-TW': '投資回報' }, icon: '📈', color: '#4EB896', bg: 'rgba(78, 184, 150, 0.15)' },
    { id: 'bonus', name: { en: 'Bonus & Incentives', 'zh-TW': '獎金分紅' }, icon: '🎉', color: '#2EB886', bg: 'rgba(46, 184, 134, 0.15)' },
    { id: 'parttime', name: { en: 'Freelance & Side-gig', 'zh-TW': '副業接案' }, icon: '💻', color: '#F7C343', bg: 'rgba(247, 195, 67, 0.15)' },
    { id: 'other_inc', name: { en: 'Other Income', 'zh-TW': '其他收入' }, icon: '🧧', color: '#8B7EB8', bg: 'rgba(139, 126, 184, 0.15)' }
  ]
};

// Autocomplete Presets per Language
const AUTOCOMPLETE_PRESETS = {
  en: [
    { title: 'Large Iced Latte', category: 'drinks', type: 'expense', amount: 5.5, currency: 'USD' },
    { title: 'Artisan Sourdough Bread', category: 'drinks', type: 'expense', amount: 6.5, currency: 'USD' },
    { title: 'Whole Foods Grocery', category: 'groceries', type: 'expense', amount: 68.5, currency: 'USD' },
    { title: 'Paper Towels & Detergent', category: 'household', type: 'expense', amount: 24.5, currency: 'USD' },
    { title: 'Flight Tickets to Tokyo', category: 'travel', type: 'expense', amount: 480, currency: 'USD' },
    { title: 'Uniqlo Winter Jacket', category: 'apparel', type: 'expense', amount: 79.9, currency: 'USD' },
    { title: 'Haircut & Hair Wash', category: 'apparel', type: 'expense', amount: 45, currency: 'USD' },
    { title: 'Souvenirs & Lifestyle Goods', category: 'goods', type: 'expense', amount: 30, currency: 'USD' },
    { title: 'Handmade Soap & Essential Oil', category: 'goods', type: 'expense', amount: 25, currency: 'USD' },
    { title: 'Metro Transit Pass', category: 'transport', type: 'expense', amount: 35, currency: 'USD' },
    { title: 'Tesla Supercharging', category: 'transport', type: 'expense', amount: 18.5, currency: 'USD' },
    { title: 'Tesla Monthly Auto Loan', category: 'transport', type: 'expense', amount: 480, currency: 'USD' },
    { title: 'Uber Ride', category: 'transport', type: 'expense', amount: 24, currency: 'USD' },
    { title: 'DoorDash Lunch Delivery', category: 'food', type: 'expense', amount: 22.5, currency: 'USD' },
    { title: 'Steam Game Sale', category: 'entertainment', type: 'expense', amount: 39.99, currency: 'USD' },
    { title: 'Google AI Pro Plan', category: 'education', type: 'expense', amount: 19.99, currency: 'USD' },
    { title: 'MacBook Air M3', category: 'shopping', type: 'expense', amount: 1099, currency: 'USD' },
    { title: 'AirPods Pro Earphones', category: 'shopping', type: 'expense', amount: 249, currency: 'USD' },
    { title: 'Annual Property / Income Tax', category: 'taxes', type: 'expense', amount: 350, currency: 'USD' },
    { title: 'High-Yield Savings Interest', category: 'interest', type: 'income', amount: 48.5, currency: 'USD' },
    { title: 'Stock Dividend', category: 'invest', type: 'income', amount: 350, currency: 'USD' },
    { title: 'Project Performance Bonus', category: 'bonus', type: 'income', amount: 1500, currency: 'USD' }
  ],
  'zh-TW': [
    { title: '中杯燕麥熱拿鐵', category: 'drinks', type: 'expense', amount: 85, currency: 'TWD' },
    { title: '法式可頌麵包', category: 'drinks', type: 'expense', amount: 65, currency: 'TWD' },
    { title: '全聯生鮮買菜', category: 'groceries', type: 'expense', amount: 560, currency: 'TWD' },
    { title: '好市多衛生紙與洗衣精', category: 'household', type: 'expense', amount: 890, currency: 'TWD' },
    { title: '日本東京機票訂位', category: 'travel', type: 'expense', amount: 13500, currency: 'TWD' },
    { title: 'Uniqlo 保暖發熱衣', category: 'apparel', type: 'expense', amount: 990, currency: 'TWD' },
    { title: '剪頭髮', category: 'apparel', type: 'expense', amount: 500, currency: 'TWD' },
    { title: '洗頭護髮', category: 'apparel', type: 'expense', amount: 300, currency: 'TWD' },
    { title: '買紀念品 / 生活選物', category: 'goods', type: 'expense', amount: 600, currency: 'TWD' },
    { title: '手工皂 / 精油 / 收納包', category: 'goods', type: 'expense', amount: 450, currency: 'TWD' },
    { title: '中油加油', category: 'transport', type: 'expense', amount: 150, currency: 'TWD' },
    { title: 'Tesla 特斯拉超充站充電', category: 'transport', type: 'expense', amount: 380, currency: 'TWD' },
    { title: '國道 eTag 通行費', category: 'transport', type: 'expense', amount: 500, currency: 'TWD' },
    { title: 'Tesla 車貸月付', category: 'transport', type: 'expense', amount: 16800, currency: 'TWD' },
    { title: '特斯拉回廠換輪胎/保養', category: 'transport', type: 'expense', amount: 28000, currency: 'TWD' },
    { title: '地鐵通勤週票', category: 'transport', type: 'expense', amount: 350, currency: 'TWD' },
    { title: 'Uber 乘車', category: 'transport', type: 'expense', amount: 240, currency: 'TWD' },
    { title: '週末朋友聚餐', category: 'food', type: 'expense', amount: 580, currency: 'TWD' },
    { title: '外送午餐便當', category: 'food', type: 'expense', amount: 180, currency: 'TWD' },
    { title: 'Steam 遊戲特價', category: 'entertainment', type: 'expense', amount: 590, currency: 'TWD' },
    { title: 'Google AI Pro 方案訂閱', category: 'education', type: 'expense', amount: 650, currency: 'TWD' },
    { title: 'MacBook Air M3 筆電', category: 'shopping', type: 'expense', amount: 35900, currency: 'TWD' },
    { title: 'AirPods Pro 2 降噪耳機', category: 'shopping', type: 'expense', amount: 7490, currency: 'TWD' },
    { title: '年度綜合所得稅/房屋稅', category: 'taxes', type: 'expense', amount: 4500, currency: 'TWD' },
    { title: '銀行活存/定存利息', category: 'interest', type: 'income', amount: 35, currency: 'TWD' },
    { title: '股票股利入帳', category: 'invest', type: 'income', amount: 3500, currency: 'TWD' },
    { title: '專案獎金', category: 'bonus', type: 'income', amount: 10000, currency: 'TWD' }
  ]
};

const INITIAL_NOW = new Date();
const INITIAL_YEAR = INITIAL_NOW.getFullYear();
const INITIAL_MONTH = INITIAL_NOW.getMonth() + 1;
const INITIAL_YM = `${INITIAL_YEAR}-${String(INITIAL_MONTH).padStart(2, '0')}`;

// Initial Sample Data (default English with Traditional Chinese localization)
const DEMO_TRANSACTIONS = [
  { id: 'tx_1', title: 'Shopping & Essentials', title_tw: '商場生活用品購物', amount: 68.5, type: 'expense', category: 'shopping', date: `${INITIAL_YM}-17`, currency: 'USD' },
  { id: 'tx_2', title: 'Oat Milk Latte', title_tw: '中杯燕麥熱拿鐵', amount: 5.75, type: 'expense', category: 'drinks', date: `${INITIAL_YM}-17`, currency: 'USD' },
  { id: 'tx_3', title: 'Weekly Metro Pass', title_tw: '地鐵通勤週票', amount: 35, type: 'expense', category: 'transport', date: `${INITIAL_YM}-16`, currency: 'USD' },
  { id: 'tx_4', title: 'Weekend Dinner with Friends', title_tw: '週末朋友聚餐', amount: 92, type: 'expense', category: 'food', date: `${INITIAL_YM}-15`, currency: 'USD' },
  { id: 'tx_5', title: 'Gaming & Entertainment Subscription', title_tw: '遊戲娛樂月費訂閱', amount: 15.99, type: 'expense', category: 'entertainment', date: `${INITIAL_YM}-15`, recurringId: 'rec_netflix', currency: 'USD' },
  { id: 'tx_9', title: 'High-Yield Savings Interest', title_tw: '高利活存利息入帳', amount: 48.5, type: 'income', category: 'interest', date: `${INITIAL_YM}-12`, currency: 'USD' },
  { id: 'tx_6', title: 'Monthly Salary Deposit', title_tw: `${INITIAL_MONTH}月份薪資入帳`, amount: 5200, type: 'income', category: 'salary', date: `${INITIAL_YM}-05`, recurringId: 'rec_salary', currency: 'USD' },
  { id: 'tx_7', title: 'Apartment Rent & Utilities', title_tw: '公寓房租與水電', amount: 1650, type: 'expense', category: 'housing', date: `${INITIAL_YM}-10`, recurringId: 'rec_rent', currency: 'USD' },
  { id: 'tx_8', title: 'Web Design Project Payment', title_tw: '網站設計接案款', amount: 850, type: 'income', category: 'parttime', date: `${INITIAL_YM}-08`, currency: 'USD' }
];

const DEMO_RECURRING = [
  { id: 'rec_salary', title: 'Monthly Salary Deposit', title_tw: '每月薪資發放', amount: 5200, type: 'income', category: 'salary', freq: 'monthly', day: 5, currency: 'USD' },
  { id: 'rec_rent', title: 'Apartment Rent & Utilities', title_tw: '公寓房租與水電', amount: 1650, type: 'expense', category: 'housing', freq: 'monthly', day: 10, currency: 'USD' },
  { id: 'rec_netflix', title: 'Gaming & Entertainment Subscription', title_tw: '遊戲娛樂月費訂閱', amount: 15.99, type: 'expense', category: 'entertainment', freq: 'monthly', day: 15, currency: 'USD' },
  { id: 'rec_gym', title: 'Health Supplement Plan', title_tw: '常備保健品定期方案', amount: 45, type: 'expense', category: 'health', freq: 'monthly', day: 25, currency: 'USD' }
];

const isDemoMode = localStorage.getItem('pocketflow_is_demo') !== 'false';

function loadInitialData(key, fallback) {
  const item = localStorage.getItem(key);
  if (item !== null) {
    try {
      const parsed = JSON.parse(item);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      console.warn('Failed to parse storage item:', key, e);
    }
  }
  return isDemoMode ? fallback : [];
}

function loadInitialFxRates() {
  const saved = localStorage.getItem(FX_RATES_KEY);
  const merged = { ...DEFAULT_FX_RATES };
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        Object.keys(DEFAULT_FX_RATES).forEach(code => {
          const val = Number(parsed[code]);
          if (Number.isFinite(val) && val > 0) {
            merged[code] = val;
          }
        });
      }
    } catch (e) {
      console.warn('Failed to parse FX rates:', e);
    }
  }
  merged.USD = 1;
  return merged;
}

const CUSTOM_CATEGORY_EMOJIS = [
  '💇', '✂️', '💆', '💅', '🎁', '🛍️', '💐',
  '🐾', '🐱', '🐶', '🏋️', '🏊', '🚴', '👶',
  '🎸', '🎨', '🪴', '📷', '🛡️', '❤️', '🏷️'
];

const CUSTOM_CATEGORY_COLORS = [
  '#F47B89', '#E87082', '#F0945D', '#E5A826', '#F7C343',
  '#4EB896', '#4DB6AC', '#4B9AE8', '#6E8CA0', '#8B7EB8'
];

function hexToRgba(hex, alpha = 0.15) {
  if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
    return `rgba(110, 140, 160, ${alpha})`;
  }
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function sanitizeCustomCategory(raw, type = 'expense') {
  if (!raw || typeof raw !== 'object') return null;
  const builtInIds = new Set([
    ...CATEGORIES.expense.map(c => c.id),
    ...CATEGORIES.income.map(c => c.id)
  ]);
  const rawName = typeof raw.name === 'string'
    ? raw.name.trim()
    : (raw.name && typeof raw.name === 'object' ? String(raw.name['zh-TW'] || raw.name.en || '').trim() : '');
  if (!rawName) return null;
  const cleanName = rawName.slice(0, 24);
  let cleanId = typeof raw.id === 'string' ? raw.id.trim() : '';
  if (!cleanId || builtInIds.has(cleanId)) {
    cleanId = generateId('custom_cat');
  }
  const cleanIcon = typeof raw.icon === 'string' && raw.icon.trim()
    ? raw.icon.trim().slice(0, 8)
    : '🏷️';
  const cleanColor = typeof raw.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.color.trim())
    ? raw.color.trim()
    : '#6E8CA0';
  return {
    id: cleanId,
    name: cleanName,
    icon: cleanIcon,
    color: cleanColor,
    bg: hexToRgba(cleanColor, 0.15),
    isCustom: true,
    type: type === 'income' ? 'income' : 'expense'
  };
}

function sanitizeCustomCategories(raw) {
  const result = { expense: [], income: [] };
  if (!raw || typeof raw !== 'object') return result;
  ['expense', 'income'].forEach(type => {
    if (!Array.isArray(raw[type])) return;
    const seen = new Set();
    raw[type].forEach(item => {
      const clean = sanitizeCustomCategory(item, type);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        result[type].push(clean);
      }
    });
  });
  return result;
}

function loadInitialCustomCategories() {
  try {
    const saved = localStorage.getItem(CUSTOM_CATEGORIES_KEY);
    if (!saved) return { expense: [], income: [] };
    return sanitizeCustomCategories(JSON.parse(saved));
  } catch (e) {
    console.warn('Failed to parse custom categories:', e);
    return { expense: [], income: [] };
  }
}

function getCategoriesForType(type) {
  const t = type === 'income' ? 'income' : 'expense';
  const builtIn = CATEGORIES[t] || CATEGORIES.expense;
  const custom = (state && state.customCategories && Array.isArray(state.customCategories[t]))
    ? state.customCategories[t]
    : [];
  return [...builtIn, ...custom];
}

function setCustomCategories(raw) {
  state.customCategories = sanitizeCustomCategories(raw);
  return state.customCategories;
}

// App State
let state = {
  lang: localStorage.getItem(LANG_KEY) || 'en', // Default to English as requested
  palette: localStorage.getItem(PALETTE_KEY) || 'sage', // Default to classic Morandi Sage
  transactions: loadInitialData(STORAGE_KEY, DEMO_TRANSACTIONS),
  recurring: loadInitialData(RECURRING_KEY, DEMO_RECURRING),
  customCategories: loadInitialCustomCategories(),
  currency: CURRENCIES[localStorage.getItem(CURRENCY_KEY)] ? localStorage.getItem(CURRENCY_KEY) : 'USD',
  fxRates: loadInitialFxRates(),
  fxUpdatedAt: localStorage.getItem(FX_UPDATED_AT_KEY) || null,
  isDemo: isDemoMode,
  currentDate: new Date(INITIAL_YEAR, INITIAL_MONTH - 1, 1),
  currentFilter: 'all',
  searchQuery: '',
  modalType: 'expense',
  selectedCategory: 'food',
  chartType: 'expense',
  modalIsRecurring: false,
  isKeypadVisible: false,
  customCatModalType: 'expense',
  customCatSelectedIcon: '🏷️',
  customCatSelectedColor: '#4EB896',
  customCatReturnToAddModal: false
};

let modalRecDayTouched = false;

function updateRecScheduleUI(freq) {
  const dict = I18N[state.lang] || I18N.en;
  const isWeekly = freq === 'weekly';
  const monthlyBox = document.getElementById('rec-monthly-container');
  const weeklyBox = document.getElementById('rec-weekly-container');
  const suffix = document.getElementById('rec-day-suffix');

  if (monthlyBox && weeklyBox) {
    if (isWeekly) {
      monthlyBox.classList.add('hidden');
      monthlyBox.classList.remove('flex');
      weeklyBox.classList.remove('hidden');
      weeklyBox.classList.add('flex');
    } else {
      weeklyBox.classList.add('hidden');
      weeklyBox.classList.remove('flex');
      monthlyBox.classList.remove('hidden');
      monthlyBox.classList.add('flex');
    }
  }
  if (suffix) {
    suffix.textContent = isWeekly ? dict.recDaySuffixWeekly : dict.recDaySuffixMonthly;
  }
}

function updateModalRecScheduleUI(freq) {
  const dict = I18N[state.lang] || I18N.en;
  const isWeekly = freq === 'weekly';
  const dayInput = document.getElementById('modal-rec-day');
  const weekdaySelect = document.getElementById('modal-rec-weekday');
  const label = document.getElementById('modal-rec-day-label');

  if (label) {
    label.textContent = isWeekly ? dict.modalRecDayLabelWeekly : dict.modalRecDayLabelMonthly;
  }
  if (dayInput && weekdaySelect) {
    if (isWeekly) {
      dayInput.classList.add('hidden');
      weekdaySelect.classList.remove('hidden');
    } else {
      weekdaySelect.classList.add('hidden');
      dayInput.classList.remove('hidden');
    }
  }
}

// Normalize demo items if user has demo state
function normalizeDemoItems() {
  if (state.isDemo) {
    state.transactions = state.transactions.map(tx => {
      const demo = DEMO_TRANSACTIONS.find(d => d.id === tx.id);
      if (demo) {
        return { ...tx, title: demo.title, title_tw: demo.title_tw, category: demo.category, date: demo.date, currency: tx.currency || demo.currency };
      }
      return tx;
    });
    state.recurring = state.recurring.map(rec => {
      const demo = DEMO_RECURRING.find(d => d.id === rec.id);
      if (demo) {
        return { ...rec, title: demo.title, title_tw: demo.title_tw, category: demo.category, currency: rec.currency || demo.currency };
      }
      return rec;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
    localStorage.setItem(RECURRING_KEY, JSON.stringify(state.recurring));
  }
}

// Security & Data Integrity Helpers
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function escapeCsvCell(value) {
  let str = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function applyEditedTitle(target, existingItem, newTitle, lang = state.lang) {
  const prevDisplayed = getItemTitle(existingItem, lang);
  if (newTitle === prevDisplayed) {
    return;
  }
  target.title = newTitle;
  if (lang === 'zh-TW' && newTitle) {
    target.title_tw = newTitle;
  } else {
    delete target.title_tw;
  }
}

function sanitizeImportedRecord(raw, isRecurring = false) {
  if (!raw || typeof raw !== 'object') return null;
  const type = raw.type === 'income' ? 'income' : 'expense';
  const amount = Number(raw.amount);
  const cleanAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  const currency = typeof raw.currency === 'string' && CURRENCIES[raw.currency] ? raw.currency : undefined;
  const record = {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : generateId(isRecurring ? 'rec' : 'tx'),
    title: typeof raw.title === 'string' ? raw.title : '',
    amount: cleanAmount,
    type,
    category: typeof raw.category === 'string' && raw.category.trim()
      ? raw.category.trim()
      : (type === 'income' ? 'other_inc' : 'other_exp')
  };
  if (typeof raw.title_tw === 'string' && raw.title_tw) {
    record.title_tw = raw.title_tw;
  }
  if (currency) {
    record.currency = currency;
  }
  if (isRecurring) {
    record.freq = raw.freq === 'weekly' ? 'weekly' : 'monthly';
    const maxDay = record.freq === 'weekly' ? 7 : 31;
    const parsedDay = parseInt(raw.day, 10);
    record.day = Number.isFinite(parsedDay) ? Math.min(Math.max(parsedDay, 1), maxDay) : 1;
  } else {
    record.date = typeof raw.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)
      ? raw.date
      : getLocalDateString();
    if (typeof raw.recurringId === 'string' && raw.recurringId.trim()) {
      record.recurringId = raw.recurringId.trim();
    }
    if (Number.isFinite(Number(raw.createdAt)) && Number(raw.createdAt) > 0) {
      record.createdAt = Number(raw.createdAt);
    }
    if (Number.isFinite(Number(raw.fxRate)) && Number(raw.fxRate) > 0 && typeof raw.fxBase === 'string' && CURRENCIES[raw.fxBase]) {
      record.fxRate = Number(raw.fxRate);
      record.fxBase = raw.fxBase;
    }
  }
  if (isRecurring && typeof raw.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.startDate)) {
    record.startDate = raw.startDate;
  }
  return record;
}

function sortTransactionsDesc(list) {
  return [...list].sort((a, b) => {
    const dateCmp = String(b.date || '').localeCompare(String(a.date || ''));
    if (dateCmp !== 0) return dateCmp;
    return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0);
  });
}

// Helpers for Title & Category Localized Strings
function getItemTitle(item, lang = state.lang) {
  if (!item) return '';
  if (lang === 'zh-TW') {
    return item.title_tw || item.title || '';
  }
  return item.title || item.title_tw || '';
}

function getCategoryName(cat) {
  if (!cat) return '';
  if (typeof cat.name === 'object') {
    return cat.name[state.lang] || cat.name.en || cat.name['zh-TW'];
  }
  return cat.name;
}

// Smart item icon resolver to pair accurate icons with item descriptions
function resolveItemIcon(category, title, fallbackIcon = '✨') {
  if (!title) return fallbackIcon;
  const t = title.toLowerCase();

  // Beverages & Drinks (differentiates coffee, tea, juices, drinks from meals)
  if (/latte|coffee|cafe|espresso|cappuccino|mocha|americano|tea|boba|milk tea|beverage|drink|smoothie|juice|starbucks|拿鐵|咖啡|美式|摩卡|卡布|手搖|珍奶|奶茶|鮮奶|茶|綠茶|紅茶|烏龍|燕麥奶|果汁|飲料|汽水|可樂|星巴克/.test(t)) {
    return '☕';
  }
  if (/beer|wine|cocktail|bar|pub|whiskey|sake|酒|啤酒|調酒|居酒屋|微醺/.test(t)) {
    return '🍺';
  }
  // Bakery, Desserts & Afternoon Tea
  if (/bread|bakery|cake|dessert|pastry|croissant|donut|toast|cookie|waffle|麵包|烘焙|蛋糕|甜點|點心|泡芙|甜甜圈|吐司|鬆餅|餅乾|下午茶/.test(t)) {
    return '🥐';
  }

  // Travel & Vacation (hotels, flights, tour tickets)
  if (category === 'travel' || /travel|trip|hotel|hostel|resort|airbnb|tour|vacation|sightseeing|luggage|passport|旅遊|旅行|飯店|旅館|民宿|住宿|景點|行程|渡假|度假|出國|一日遊/.test(t)) {
    if (/hotel|hostel|resort|airbnb|飯店|旅館|住宿|民宿|訂房/.test(t)) return '🏨';
    if (/flight|airline|plane|airport|機票|航空|飛機/.test(t)) return '✈️';
    if (/ticket|pass|tour|門票|景點|行程|票券/.test(t)) return '🎫';
    return '✈️';
  }

  // Taxes & Government Fees
  if (category === 'taxes' || /tax|duty|fee|fine|license|levy|所得稅|綜所稅|房屋稅|地價稅|牌照稅|燃料費|稅|規費|罰單|印花稅/.test(t)) {
    return '🧾';
  }

  // AI Services & Subscriptions
  if (/chatgpt|openai|gemini|claude|copilot|midjourney|perplexity|google ai|ai pro|gpt|ai 訂閱|ai訂閱|人工智慧/.test(t)) {
    return '🤖';
  }

  // Cloud Storage & Sync Services
  if (/icloud|google one|dropbox|onedrive|cloud storage|雲端硬碟|雲端空間|雲端儲存|網盤/.test(t)) {
    return '☁️';
  }

  // Software & Productivity Tools
  if (/notion|figma|adobe|photoshop|illustrator|office 365|microsoft 365|github|app store|google play|軟體授權|生產力工具/.test(t)) {
    return '💻';
  }

  // Shopping & Goods (souvenirs, lifestyle goods, pouches, charms, soaps, essential oils, gifts)
  if (category === 'goods' || (!['shopping', 'travel', 'household', 'apparel'].includes(category) && /souvenir|omiyage|gift|present|bouquet|essential oil|pouch|keychain|紀念品|記念品|伴手禮|名產|土產|禮物|送禮|禮盒|紅包|禮金|花束|手工皂|精油|香氛|收納包|吊飾|鑰匙圈/.test(t))) {
    if (/red envelope|紅包|禮金/.test(t)) return '🧧';
    if (/bouquet|flower|花束|鮮花/.test(t)) return '💐';
    if (/handmade soap|手工皂|香皂/.test(t)) return '🧼';
    if (/essential oil|aroma|candle|diffuser|精油|香氛|蠟燭|擴香/.test(t)) return '🕯️';
    if (/hat|beanie|cap|scarf|毛帽|帽子|圍巾/.test(t)) return '🧢';
    if (/pouch|bag|tote|wallet|收納包|化妝包|零錢包|提袋/.test(t)) return '👜';
    if (/charm|keychain|strap|吊飾|鑰匙圈|掛飾/.test(t)) return '🎀';
    if (/souvenir|omiyage|gift|present|紀念品|記念品|伴手禮|禮物|送禮|禮盒/.test(t)) return '🎁';
    return '🛍️';
  }

  // Personal Care & Salon keywords (haircut, hair wash, spa, massage, manicure)
  if (!['shopping', 'travel', 'household', 'goods'].includes(category) && /haircut|hair wash|barber|salon|massage|spa|manicure|pedicure|facial|剪頭髮|剪髮|理髮|洗頭|美髮|燙髮|染髮|護髮|美甲|美睫|修眉|按摩|做臉/.test(t)) {
    if (/manicure|pedicure|nail|美甲|美睫/.test(t)) return '💅';
    if (/hair wash|massage|spa|facial|洗頭|護髮|按摩|做臉/.test(t) && !/haircut|剪頭髮|剪髮|理髮/.test(t)) return '💆';
    return '✂️';
  }

  // Household & Daily Essentials
  if (category === 'household' || (!['shopping', 'travel', 'goods'].includes(category) && /tissue|shampoo|soap|detergent|towel|clean|toilet|toothpaste|衛生紙|洗髮|沐浴|洗衣精|洗碗精|清潔劑|牙膏|毛巾|垃圾袋|掃具|日用品/.test(t))) {
    return '🧻';
  }

  // Apparel & Care (clothes, hats, beauty, skincare, personal care)
  if (category === 'apparel' || (!['shopping', 'travel', 'goods'].includes(category) && /clothes|clothing|shirt|pants|dress|shoes|jacket|hat|beanie|uniqlo|zara|cosmetic|skincare|makeup|beauty|衣服|服飾|褲|洋裝|外套|鞋|毛帽|帽子|保養品|化妝|彩妝|防曬|面霜|口紅/.test(t))) {
    if (/cosmetic|skincare|makeup|beauty|保養|化妝|彩妝|口紅|乳液|精華|防曬/.test(t)) return '💄';
    if (/hat|beanie|cap|scarf|毛帽|帽子|圍巾/.test(t)) return '🧢';
    return '👗';
  }

  // Groceries & Fresh Cooking Ingredients
  if (category === 'groceries' || (!['shopping', 'apparel', 'household', 'travel', 'goods'].includes(category) && /grocery|market|supermarket|vegetable|fruit|meat|seafood|cooking|食材|買菜|生鮮|蔬菜|水果|全聯|家樂福|好市多|costco|px mart|大潤發|愛買|菜市場|傳統市場|肉品|海鮮/.test(t))) {
    return '🛒';
  }

  // Food & Meals
  if (category === 'food' || (!['travel', 'groceries', 'household', 'apparel', 'taxes', 'shopping', 'housing', 'goods'].includes(category) && !/飯店|旅館|民宿|住宿/.test(t) && /food|meal|dinner|lunch|breakfast|brunch|burger|sandwich|pizza|sushi|ramen|noodle|pasta|steak|rice|bento|salad|snack|restaurant|餐|飯|麵|午餐|晚餐|早餐|早午餐|聚餐|便當|火鍋|壽司|拉麵|牛排|披薩|漢堡|炸雞|水餃|夜市|小吃/.test(t))) {
    if (/burger|hamburger|漢堡|麥當勞|肯德基|fast food/.test(t)) return '🍔';
    if (/noodle|ramen|pasta|spaghetti|麵|拉麵|義大利麵|牛肉麵/.test(t)) return '🍜';
    if (/pizza|披薩|比薩/.test(t)) return '🍕';
    if (/sushi|japanese|壽司|生魚片|日料/.test(t)) return '🍣';
    if (/bento|便當/.test(t)) return '🍱';
    return '🍽️';
  }

  // Transportation & Auto (public transit vs driving vs taxi vs bike vs car maintenance vs EV charging vs tolls)
  if (category === 'transport' || (!['shopping', 'education', 'housing', 'apparel'].includes(category) && /metro|subway|transit|bus|train|mrt|uber|taxi|gas|fuel|flight|parking|traffic|charge|tesla|toll|etag|tire|loan|交通|通勤|行車|車|加油|超充|過路費|輪胎/.test(t))) {
    if (/maintenance|repair|tire|service|保養|修車|車輛保養|驗車|輪胎|換胎|修繕|維修|板金/.test(t)) return '🔧';
    if (/toll|etag|etc|過路費|通行費|高速公路/.test(t)) return '🛣️';
    if (/charge|charging|supercharger|充電|超充/.test(t) || (/tesla|特斯拉/.test(t) && !/貸|買|買車|租|保養|維修|修|輪胎/.test(t))) return '⚡';
    if (/metro|subway|mrt|train|rail|pass|ticket|transit|地鐵|捷運|高鐵|火車|台鐵|電車|週票|月票|票|悠遊卡|一卡通/.test(t)) return '🚇';
    if (/bus|coach|公車|客運|巴士/.test(t)) return '🚌';
    if (/uber|taxi|cab|lyft|計程車|小黃|乘車|叫車/.test(t)) return '🚕';
    if (/bike|bicycle|youbike|ubike|單車|腳踏車|自行車/.test(t)) return '🚲';
    if (/gas|fuel|petrol|oil|加油|中油|台塑/.test(t)) return '⛽';
    if (/parking|parking fee|停車|車位/.test(t)) return '🅿️';
    if (/loan|車貸|特斯拉貸/.test(t)) return '🚗';
    if (/flight|plane|airline|airport|機票|航空|飛機/.test(t)) return '✈️';
    return '🚗';
  }

  // Entertainment
  if (category === 'entertainment' || /game|stream|movie|cinema|netflix|spotify|youtube|娛樂|休閒/.test(t)) {
    if (/netflix|disney|movie|cinema|film|theater|hbo|tv|電影|影集|戲院|串流/.test(t)) return '🎬';
    if (/spotify|music|concert|apple music|音樂|演唱會|k歌|ktv/.test(t)) return '🎵';
    if (/exhibition|expo|museum|gallery|展覽|看展|美術館|博覽會/.test(t)) return '🎨';
    if (/game|steam|playstation|switch|xbox|nintendo|遊戲|電玩/.test(t)) return '🎮';
    return '🎮';
  }

  // Housing & Utilities
  if (category === 'housing' || /rent|mortgage|utility|water|electric|power|gas|internet|wifi|phone|telecom|房租|房貸|水電|水費|電費|瓦斯|電話費|話費|網費|寬頻|電信/.test(t)) {
    if (/water|水費/.test(t)) return '💧';
    if (/electric|power|energy|電費/.test(t)) return '⚡';
    if (/wifi|internet|telecom|broadband|phone|mobile|網費|網路|寬頻|電信|話費|電話費/.test(t)) return '🌐';
    if (/mortgage|房貸/.test(t)) return '🏠';
    if (/rent|apartment|lease|房租|租金|公寓/.test(t)) return '🏠';
    return '🏠';
  }

  // Health & Medical
  if (category === 'health' || /gym|fitness|workout|hospital|clinic|doctor|medicine|pharmacy|健保|看診|醫院|診所|藥|健身/.test(t)) {
    if (/gym|fitness|workout|sport|yoga|健身|重訓|運動|瑜伽/.test(t)) return '🏋️';
    if (/hospital|clinic|doctor|dentist|醫|診所|牙醫|健檢/.test(t)) return '🏥';
    return '💊';
  }

  // Education
  if (category === 'education' || (!['shopping', 'apparel', 'household', 'transport'].includes(category) && /\bbook\b|\bbooks\b|course|study|class|tutor|lesson|書籍|買書|書籍|課程|學習|進修|學費|教材|講座/.test(t))) {
    return '📚';
  }

  // Tech & Gadgets (3C 數位 / 電腦設備 / 影音家電)
  if (category === 'shopping' || /apple|iphone|ipad|mac|pixel|galaxy|laptop|pc|computer|electronic|gadget|3c|device|appliance|電腦|手機|平板|筆電|耳機|相機|家電|科技|數位|購物/.test(t)) {
    if (/headphone|earphone|airpods|speaker|audio|soundbar|耳機|喇叭|音響/.test(t)) return '🎧';
    if (/camera|lens|gopro|dji|相機|鏡頭|單眼|空拍/.test(t)) return '📷';
    if (/watch|apple watch|garmin|手錶|智慧手錶/.test(t)) return '⌚';
    if (/laptop|macbook|mac mini|pc|computer|monitor|keyboard|mouse|筆電|電腦|主機|螢幕|鍵盤|滑鼠/.test(t)) return '💻';
    if (/appliance|tv|dyson|vacuum|air purifier|fridge|dryer|家電|電視|吸塵器|空氣清淨機|除濕機|吹風機|洗衣機|冰箱/.test(t)) return '🔌';
    if (/phone|iphone|pixel|galaxy|ipad|tablet|手機|平板/.test(t)) return '📱';
    if (/shopping|mall|商場|購物/.test(t)) return '🛍️';
    return '📱';
  }

  // Income sources
  if (/salary|payroll|wage|薪資|月薪|發薪/.test(t)) return '💰';
  if (/interest|bank|savings|利息|活存|定存/.test(t)) return '🏦';
  if (/dividend|stock|invest|crypto|股利|股票|投資|分紅/.test(t)) return '📈';
  if (/bonus|獎金|紅利/.test(t)) return '🎉';
  if (/freelance|project|side-gig|parttime|接案|副業|外包/.test(t)) return '💻';

  return fallbackIcon;
}

function getCategoryMeta(type, catId, title = '') {
  const list = getCategoriesForType(type);
  const found = list.find(c => c.id === catId);
  const baseIcon = found ? found.icon : '✨';
  const resolvedIcon = (found && found.isCustom)
    ? baseIcon
    : (title ? resolveItemIcon(catId, title, baseIcon) : baseIcon);
  if (found) {
    return {
      ...found,
      name: getCategoryName(found),
      icon: resolvedIcon
    };
  }
  return {
    id: catId,
    name: state.lang === 'en' ? 'Other' : '其他',
    icon: resolvedIcon,
    color: '#788282',
    bg: 'rgba(120, 130, 130, 0.15)'
  };
}

function getCurrencySymbol() {
  return (CURRENCIES[state.currency] && CURRENCIES[state.currency].symbol) || '$';
}

// Non-blocking Toast & Custom Confirmation Dialog Helpers
let toastHideTimer = null;
let toastActionHandler = null;
let activeConfirmResolver = null;
let lastFocusedBeforeModal = null;

function showToast(message, options = {}) {
  const toastEl = document.getElementById('app-toast');
  const msgEl = document.getElementById('app-toast-message');
  const actionBtn = document.getElementById('app-toast-action-btn');
  if (!toastEl || !msgEl) return;

  if (toastHideTimer) {
    clearTimeout(toastHideTimer);
    toastHideTimer = null;
  }

  const { actionLabel = '', onAction = null, duration = 4000, variant = 'default' } = options;
  msgEl.textContent = message;

  toastEl.classList.remove('bg-slate-900/95', 'bg-rose-700/95', 'bg-emerald-700/95');
  if (variant === 'error') {
    toastEl.classList.add('bg-rose-700/95');
  } else if (variant === 'success') {
    toastEl.classList.add('bg-emerald-700/95');
  } else {
    toastEl.classList.add('bg-slate-900/95');
  }

  toastActionHandler = typeof onAction === 'function' ? onAction : null;
  if (actionBtn) {
    if (actionLabel && toastActionHandler) {
      actionBtn.textContent = actionLabel;
      actionBtn.classList.remove('hidden');
      actionBtn.onclick = () => {
        const fn = toastActionHandler;
        toastActionHandler = null;
        toastEl.classList.add('hidden');
        if (toastHideTimer) clearTimeout(toastHideTimer);
        if (fn) fn();
      };
    } else {
      actionBtn.classList.add('hidden');
      actionBtn.onclick = null;
    }
  }

  toastEl.classList.remove('hidden');
  toastHideTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
    toastActionHandler = null;
  }, duration);
}

function resolveConfirmDialog(result) {
  const modal = document.getElementById('confirm-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  const resolver = activeConfirmResolver;
  activeConfirmResolver = null;
  if (resolver) resolver(Boolean(result));
}

function showConfirmDialog({ title, message, confirmLabel, cancelLabel, danger = false } = {}) {
  const modal = document.getElementById('confirm-modal');
  const titleEl = document.getElementById('confirm-modal-title');
  const msgEl = document.getElementById('confirm-modal-message');
  const okBtn = document.getElementById('confirm-modal-ok-btn');
  const cancelBtn = document.getElementById('confirm-modal-cancel-btn');
  const dict = I18N[state.lang] || I18N.en;

  if (!modal || !msgEl || !okBtn || !cancelBtn) {
    return Promise.resolve(false);
  }

  if (activeConfirmResolver) {
    activeConfirmResolver(false);
    activeConfirmResolver = null;
  }

  if (titleEl) titleEl.textContent = title || dict.confirmTitle;
  msgEl.textContent = message || '';
  cancelBtn.textContent = cancelLabel || dict.cancelBtn;
  okBtn.textContent = confirmLabel || dict.confirmBtn;
  okBtn.className = danger
    ? 'px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition cursor-pointer'
    : 'px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition cursor-pointer';

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => okBtn.focus(), 20);

  return new Promise((resolve) => {
    activeConfirmResolver = resolve;
  });
}

function updateCurrencySymbols() {
  const sym = getCurrencySymbol();
  document.querySelectorAll('.curr-symbol').forEach(el => {
    el.textContent = sym;
  });
}

// Multi-currency FX Helpers
function getExchangeRate(fromCurr, toCurr = state.currency, rates = state.fxRates) {
  const from = CURRENCIES[fromCurr] ? fromCurr : state.currency;
  const to = CURRENCIES[toCurr] ? toCurr : state.currency;
  if (from === to) return 1;
  const rateTable = rates || DEFAULT_FX_RATES;
  const fromPerUsd = Number(rateTable[from]) > 0 ? Number(rateTable[from]) : (DEFAULT_FX_RATES[from] || 1);
  const toPerUsd = Number(rateTable[to]) > 0 ? Number(rateTable[to]) : (DEFAULT_FX_RATES[to] || 1);
  return toPerUsd / fromPerUsd;
}

function convertTxToBase(tx, baseCurr = state.currency, rates = state.fxRates) {
  const amt = Number((tx && tx.amount) || 0);
  if (!Number.isFinite(amt)) return 0;
  const txCurr = (tx && tx.currency && CURRENCIES[tx.currency]) ? tx.currency : baseCurr;
  if (txCurr === baseCurr) return amt;
  if (tx && Number(tx.fxRate) > 0 && tx.fxBase === baseCurr) {
    return amt * Number(tx.fxRate);
  }
  return amt * getExchangeRate(txCurr, baseCurr, rates);
}

function saveFxRates(rates, updatedAt = null) {
  const cleanRates = { ...DEFAULT_FX_RATES };
  Object.keys(DEFAULT_FX_RATES).forEach(code => {
    const val = Number(rates && rates[code]);
    if (Number.isFinite(val) && val > 0) {
      cleanRates[code] = val;
    }
  });
  cleanRates.USD = 1;
  state.fxRates = cleanRates;
  state.fxUpdatedAt = updatedAt;
  localStorage.setItem(FX_RATES_KEY, JSON.stringify(cleanRates));
  if (updatedAt) {
    localStorage.setItem(FX_UPDATED_AT_KEY, updatedAt);
  } else {
    localStorage.removeItem(FX_UPDATED_AT_KEY);
  }
}

function renderFxRatesUI() {
  const dict = I18N[state.lang] || I18N.en;
  const baseSelect = document.getElementById('settings-base-currency');
  if (baseSelect) {
    baseSelect.value = state.currency;
  }

  const lastUpdatedEl = document.getElementById('fx-last-updated-text');
  if (lastUpdatedEl) {
    if (state.fxUpdatedAt) {
      const d = new Date(state.fxUpdatedAt);
      const timeStr = isNaN(d.getTime())
        ? state.fxUpdatedAt
        : (state.lang === 'zh-TW'
            ? `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
            : d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }));
      lastUpdatedEl.textContent = dict.fxLastUpdated(timeStr);
    } else {
      const isCustom = Object.keys(DEFAULT_FX_RATES).some(
        code => code !== 'USD' && Math.abs((state.fxRates[code] || 0) - DEFAULT_FX_RATES[code]) > 1e-6
      );
      lastUpdatedEl.textContent = isCustom ? dict.fxUsingCustom : dict.fxUsingDefault;
    }
  }

  const inputsWrap = document.getElementById('fx-rates-inputs');
  if (inputsWrap) {
    const baseSym = getCurrencySymbol();
    inputsWrap.innerHTML = Object.keys(CURRENCIES)
      .filter(code => code !== 'USD')
      .map(code => {
        const rateVal = state.fxRates[code] || DEFAULT_FX_RATES[code];
        const helperText = state.currency !== 'USD' && code !== state.currency
          ? `1 ${code} ≈ ${formatMoney(getExchangeRate(code, state.currency), state.currency)} ${state.currency}`
          : (state.currency !== 'USD' && code === state.currency
              ? `1 USD ≈ ${baseSym}${formatMoney(rateVal, state.currency)}`
              : '');
        return `
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="font-bold text-slate-700 dark:text-slate-200 w-16 shrink-0">1 USD =</span>
              <input type="number" step="any" min="0.0001" data-fx-code="${code}" value="${rateVal}"
                     class="fx-rate-input w-24 px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <span class="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">${code}</span>
            </div>
            ${helperText ? `<span class="text-[10px] text-slate-400 truncate">${escapeHtml(helperText)}</span>` : ''}
          </div>
        `;
      }).join('');
  }
}

async function syncLatestFxRates() {
  const dict = I18N[state.lang] || I18N.en;
  const syncBtn = document.getElementById('fx-sync-btn');
  const syncLabel = document.getElementById('fx-sync-btn-label');
  if (syncBtn) syncBtn.disabled = true;
  if (syncLabel) syncLabel.textContent = dict.fxSyncingBtn;

  try {
    let fetchedRates = null;
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (res.ok) {
        const json = await res.json();
        if (json && json.rates) fetchedRates = json.rates;
      }
    } catch (_) {}

    if (!fetchedRates) {
      const res2 = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json');
      if (res2.ok) {
        const json2 = await res2.json();
        if (json2 && json2.usd) {
          fetchedRates = {};
          Object.keys(DEFAULT_FX_RATES).forEach(code => {
            const val = Number(json2.usd[code.toLowerCase()]);
            if (Number.isFinite(val) && val > 0) fetchedRates[code] = val;
          });
        }
      }
    }

    if (!fetchedRates) throw new Error('FX fetch failed');

    const nextRates = { ...state.fxRates };
    Object.keys(DEFAULT_FX_RATES).forEach(code => {
      const val = Number(fetchedRates[code]);
      if (Number.isFinite(val) && val > 0) {
        nextRates[code] = Number(val.toFixed(4));
      }
    });

    saveFxRates(nextRates, new Date().toISOString());
    renderFxRatesUI();
    render();
    updateModalFxPreview();
    showToast(dict.fxSyncSuccess, { variant: 'success' });
  } catch (err) {
    console.warn('FX sync error:', err);
    showToast(dict.fxSyncError, { variant: 'error' });
  } finally {
    if (syncBtn) syncBtn.disabled = false;
    if (syncLabel) syncLabel.textContent = dict.fxSyncBtn;
  }
}

function updateModalFxPreview() {
  const previewEl = document.getElementById('fx-conversion-preview');
  const currSelect = document.getElementById('modal-currency-select');
  const amtInput = document.getElementById('input-amount');
  if (!previewEl || !currSelect || !amtInput) return;

  const selectedCurr = currSelect.value || state.currency;
  if (selectedCurr === state.currency) {
    previewEl.classList.add('hidden');
    previewEl.textContent = '';
    return;
  }

  const rawAmt = (amtInput.value || '').trim();
  const evaluated = rawAmt && !isDivisionByZeroExpr(rawAmt) ? evaluateExpression(rawAmt) : null;
  if (evaluated === null || !Number.isFinite(evaluated) || evaluated <= 0) {
    previewEl.classList.add('hidden');
    previewEl.textContent = '';
    return;
  }

  const editId = document.getElementById('edit-id')?.value;
  let rate = getExchangeRate(selectedCurr, state.currency);
  if (editId) {
    const existingTx = state.transactions.find(t => t.id === editId);
    if (existingTx && existingTx.currency === selectedCurr && existingTx.fxBase === state.currency && Number(existingTx.fxRate) > 0) {
      rate = Number(existingTx.fxRate);
    }
  }

  const converted = evaluated * rate;
  const baseSym = getCurrencySymbol();
  const rateDisplay = rate >= 1 ? rate.toFixed(2) : rate.toFixed(4);
  previewEl.textContent = `≈ ${baseSym} ${formatMoney(converted, state.currency)} (1 ${selectedCurr} ≈ ${rateDisplay} ${state.currency})`;
  previewEl.classList.remove('hidden');
}

// Helper: Get local YYYY-MM-DD date string without UTC timezone shift
function getLocalDateString(d = new Date()) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Format Numbers with Commas according to active locale and currency standards
function formatMoney(amount, currency = null) {
  const curr = currency || state.currency || 'USD';
  const locale = state.lang === 'en' ? 'en-US' : 'zh-TW';
  const num = Number(amount || 0);

  // Currencies without cents/decimals
  if (curr === 'JPY' || curr === 'KRW') {
    return num.toLocaleString(locale, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  // TWD: whole numbers use 0 decimals, fractional uses 2 decimals
  if (curr === 'TWD') {
    if (num % 1 === 0) {
      return num.toLocaleString(locale, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    }
    return num.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // USD, EUR, GBP, HKD: always 2 decimals so +$6,098.50 is properly formatted and neat
  return num.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Autocomplete suggestions based on transaction history & localized presets
function getAutocompleteSuggestions(query) {
  if (!query || query.trim() === '') return [];
  const q = query.toLowerCase().trim();
  const map = new Map();

  const presets = AUTOCOMPLETE_PRESETS[state.lang] || AUTOCOMPLETE_PRESETS.en;

  // Search through presets
  presets.forEach(p => {
    if (p.title.toLowerCase().includes(q)) {
      map.set(p.title, {
        title: p.title,
        category: p.category,
        amount: p.amount,
        type: p.type,
        currency: p.currency || 'USD'
      });
    }
  });

  // Search through recurring rules
  state.recurring.forEach(item => {
    const title = getItemTitle(item);
    if (title && title.toLowerCase().includes(q)) {
      if (!map.has(title)) {
        map.set(title, {
          title,
          category: item.category,
          amount: item.amount,
          type: item.type,
          currency: item.currency || 'USD',
          isRecurring: true,
          freq: item.freq,
          day: item.day
        });
      }
    }
  });

  // Search through transaction history
  state.transactions.forEach(item => {
    const title = getItemTitle(item);
    if (title && title.toLowerCase().includes(q)) {
      if (!map.has(title)) {
        map.set(title, {
          title,
          category: item.category,
          amount: item.amount,
          type: item.type,
          currency: item.currency || 'USD'
        });
      }
    }
  });

  return Array.from(map.values()).slice(0, 5);
}

// Save to LocalStorage
function persistData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
  localStorage.setItem(RECURRING_KEY, JSON.stringify(state.recurring));
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(state.customCategories));
  localStorage.setItem(CURRENCY_KEY, state.currency);
  localStorage.setItem(LANG_KEY, state.lang);
  render();
}

// ================= I18N APPLICATION ENGINE =================
function applyI18nAttributes(dict) {
  if (typeof document.querySelectorAll !== 'function') return;
  const bindings = [
    ['[data-i18n]', 'data-i18n', (el, val) => { el.textContent = val; }],
    ['[data-i18n-html]', 'data-i18n-html', (el, val) => { el.innerHTML = val; }],
    ['[data-i18n-placeholder]', 'data-i18n-placeholder', (el, val) => { el.setAttribute('placeholder', val); }],
    ['[data-i18n-title]', 'data-i18n-title', (el, val) => { el.setAttribute('title', val); }]
  ];
  bindings.forEach(([selector, attr, apply]) => {
    document.querySelectorAll(selector).forEach(el => {
      const key = el.getAttribute(attr);
      if (key && dict[key] !== undefined) {
        apply(el, dict[key]);
      }
    });
  });
}

function localizeWeekdaySelect(selectEl, weekdays) {
  if (!selectEl || !Array.isArray(weekdays)) return;
  const curVal = selectEl.value;
  selectEl.innerHTML = weekdays.map((w, idx) => `<option value="${idx + 1}">${escapeHtml(w)}</option>`).join('');
  if (curVal) selectEl.value = curVal;
}

function applyLanguage() {
  const lang = state.lang;
  const dict = I18N[lang] || I18N.en;

  // Update HTML document attributes
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-TW';
  document.title = dict.appTitle;

  // Dynamic PWA Manifest update for localized shortcuts
  const manifestLink = document.getElementById('manifest-link');
  if (manifestLink) {
    const targetManifest = lang === 'zh-TW' ? './manifest.zh.json' : './manifest.json';
    if (manifestLink.getAttribute('href') !== targetManifest) {
      manifestLink.setAttribute('href', targetManifest);
    }
  }

  // Declarative static translations via data-i18n* attributes
  applyI18nAttributes(dict);

  // Dynamic & state-dependent UI labels
  updateScreenMode();
  checkDueRecurring();

  // Add/Edit Transaction Modal (mode-dependent strings)
  const isEditingTx = Boolean(document.getElementById('edit-id')?.value);
  const modalHeading = document.getElementById('modal-heading-text');
  if (modalHeading) modalHeading.textContent = isEditingTx ? dict.modalEditTitle : dict.modalNewTitle;

  const toggleKeypadText = document.getElementById('toggle-keypad-text');
  if (toggleKeypadText) {
    toggleKeypadText.textContent = state.isKeypadVisible !== false ? dict.calcToggleHide : dict.calcToggleShow;
  }

  const modalSubmitBtn = document.getElementById('modal-submit-btn');
  if (modalSubmitBtn) {
    if (state.modalType === 'income') {
      modalSubmitBtn.textContent = isEditingTx ? dict.updateIncome : dict.saveIncome;
    } else {
      modalSubmitBtn.textContent = isEditingTx ? dict.updateExpense : dict.saveExpense;
    }
  }

  updateKeypadEqualBtn();

  const modalRecFreq = document.getElementById('modal-rec-freq');
  const isWeeklyModal = modalRecFreq && modalRecFreq.value === 'weekly';
  const modalRecDayLabel = document.getElementById('modal-rec-day-label');
  if (modalRecDayLabel) modalRecDayLabel.textContent = isWeeklyModal ? dict.modalRecDayLabelWeekly : dict.modalRecDayLabelMonthly;
  localizeWeekdaySelect(document.getElementById('modal-rec-weekday'), dict.weekdays);

  // Recurring Modal (mode-dependent strings & options)
  const isEditingRec = Boolean(document.getElementById('rec-edit-id')?.value);
  const recAddTitle = document.getElementById('rec-add-title');
  if (recAddTitle) recAddTitle.textContent = isEditingRec ? dict.editRecurringTitle : dict.addRecurringTitle;

  const recFreq = document.getElementById('rec-freq');
  const isWeeklyRec = recFreq && recFreq.value === 'weekly';
  const recDaySuffix = document.getElementById('rec-day-suffix');
  if (recDaySuffix) recDaySuffix.textContent = isWeeklyRec ? dict.recDaySuffixWeekly : dict.recDaySuffixMonthly;
  localizeWeekdaySelect(document.getElementById('rec-weekday'), dict.weekdays);

  const recSubmitBtn = document.getElementById('rec-submit-btn');
  if (recSubmitBtn) recSubmitBtn.textContent = isEditingRec ? dict.updateRecurringBtn : dict.addRecurringBtn;

  const recFormEl = document.getElementById('recurring-form');
  const isRecFormOpen = Boolean(recFormEl && recFormEl.classList && typeof recFormEl.classList.contains === 'function' && !recFormEl.classList.contains('hidden'));
  const recToggleBtn = document.getElementById('rec-toggle-form-btn');
  if (recToggleBtn) recToggleBtn.textContent = isRecFormOpen ? dict.recToggleHideBtn : dict.recToggleAddBtn;

  updateRecCategoryOptions();

  // Dynamic Settings sections
  renderPaletteSelectorUI();
  renderFxRatesUI();
  updateCustomCatSettingsCount();
  updateGoogleDriveStatusUI();
  updateSafetySnapshotUI();

  // Re-render UI components with localized text
  renderCategoryPicker();
  renderCustomCategoriesUI();
  render();
  renderRecurringList();
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'zh-TW' : 'en';
  localStorage.setItem(LANG_KEY, state.lang);
  applyLanguage();
}

// Foldable Screen observer
function initFoldScreenObserver() {
  window.addEventListener('resize', updateScreenMode);
  updateScreenMode();
}

function updateScreenMode() {
  const isDualPane = window.innerWidth >= 768;
  const textEl = document.getElementById('screen-mode-text');
  const dict = I18N[state.lang] || I18N.en;
  if (textEl) {
    textEl.textContent = isDualPane ? dict.screenModeDual : dict.screenModeSingle;
  }
  updateMonthLabel();
}

function updateMonthLabel() {
  const monthLabel = document.getElementById('current-month-label');
  if (!monthLabel) return;
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  const dict = I18N[state.lang] || I18N.en;
  if (state.lang === 'en') {
    const isMobile = window.innerWidth < 640;
    const monthName = isMobile && dict.shortMonths ? dict.shortMonths[month - 1] : dict.months[month - 1];
    monthLabel.textContent = `${monthName} ${year}`;
  } else {
    monthLabel.textContent = `${year}年${month}月`;
  }
}

// Currency Symbol Init
function initCurrency() {
  updateCurrencySymbols();
}

// Theme handling
function initTheme() {
  const isDark = localStorage.getItem(THEME_KEY) === 'dark' || 
    (!localStorage.getItem(THEME_KEY) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (isDark) {
    document.documentElement.classList.add('dark');
    document.getElementById('moon-icon').classList.add('hidden');
    document.getElementById('sun-icon').classList.remove('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    document.getElementById('sun-icon').classList.add('hidden');
    document.getElementById('moon-icon').classList.remove('hidden');
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    document.getElementById('moon-icon').classList.toggle('hidden', dark);
    document.getElementById('sun-icon').classList.toggle('hidden', !dark);
    const p = MORANDI_PALETTES[state.palette] || MORANDI_PALETTES.sage;
    const metaTheme = document.querySelector && document.querySelector('meta[name="theme-color"]');
    if (metaTheme && typeof metaTheme.setAttribute === 'function') {
      metaTheme.setAttribute('content', dark ? p.bgDark : p.primary);
    }
  });
}

// Morandi Palette Controller
function applyPalette(paletteKey, save = true) {
  if (paletteKey === 'taupe') paletteKey = 'pine';
  const p = MORANDI_PALETTES[paletteKey] || MORANDI_PALETTES.sage;
  state.palette = p.id;
  if (save) {
    try {
      localStorage.setItem(PALETTE_KEY, p.id);
    } catch (_) {}
  }

  // Set CSS Custom Properties on documentElement safely
  if (document.documentElement && document.documentElement.style && typeof document.documentElement.style.setProperty === 'function') {
    document.documentElement.style.setProperty('--pf-primary', p.primary);
    document.documentElement.style.setProperty('--pf-primary-rgb', p.primaryRgb);
    document.documentElement.style.setProperty('--pf-primary-dark', p.primaryDark);
    document.documentElement.style.setProperty('--pf-primary-dark-rgb', p.primaryDarkRgb);
    document.documentElement.style.setProperty('--pf-income', p.income);
    document.documentElement.style.setProperty('--pf-income-rgb', p.incomeRgb);
    document.documentElement.style.setProperty('--pf-expense', p.expense);
    document.documentElement.style.setProperty('--pf-expense-rgb', p.expenseRgb);
    document.documentElement.style.setProperty('--pf-bg-light', p.bgLight);
    document.documentElement.style.setProperty('--pf-bg-dark', p.bgDark);
    document.documentElement.style.setProperty('--pf-card-dark', p.cardDark);
    document.documentElement.style.setProperty('--pf-border-dark', p.borderDark);
  }

  // Update Category colors dynamically
  if (CATEGORIES && CATEGORIES.expense && CATEGORIES.income) {
    CATEGORIES.expense.forEach(c => {
      if (p.categories[c.id]) {
        c.color = p.categories[c.id].color;
        c.bg = p.categories[c.id].bg;
      }
    });
    CATEGORIES.income.forEach(c => {
      if (p.categories[c.id]) {
        c.color = p.categories[c.id].color;
        c.bg = p.categories[c.id].bg;
      }
    });
  }

  // Update mobile browser toolbar color
  const isDark = document.documentElement && document.documentElement.classList && document.documentElement.classList.contains && document.documentElement.classList.contains('dark');
  const metaTheme = document.querySelector && document.querySelector('meta[name="theme-color"]');
  if (metaTheme && typeof metaTheme.setAttribute === 'function') {
    metaTheme.setAttribute('content', isDark ? p.bgDark : p.primary);
  }

  // Render selector grid in Settings modal
  renderPaletteSelectorUI();

  // If UI components exist, refresh views that depend on palette colors
  if (typeof render === 'function' && document.getElementById('net-balance')) {
    render();
  }
  if (typeof renderCategoryPicker === 'function' && document.getElementById('category-grid')) {
    renderCategoryPicker();
  }
  if (typeof renderRecurringList === 'function' && document.getElementById('recurring-rules-list')) {
    renderRecurringList();
  }
}

function renderPaletteSelectorUI() {
  const grid = document.getElementById('palette-options-grid');
  if (!grid) return;
  const isEn = state.lang === 'en';

  const badgeEl = document.getElementById('palette-active-badge');
  const activePalette = MORANDI_PALETTES[state.palette] || MORANDI_PALETTES.sage;
  if (badgeEl) {
    badgeEl.textContent = isEn ? activePalette.badge.en : activePalette.badge['zh-TW'];
  }

  grid.innerHTML = Object.values(MORANDI_PALETTES).map(p => {
    const isActive = p.id === state.palette;
    const name = isEn ? p.name.en : p.name['zh-TW'];
    const badge = isEn ? p.badge.en : p.badge['zh-TW'];
    const activeClasses = isActive 
      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-sm ring-2 ring-indigo-500/20' 
      : 'border-slate-200/80 dark:border-slate-800 hover:bg-slate-100/70 dark:hover:bg-slate-800/60';

    return `
      <button type="button" data-palette-id="${p.id}" class="palette-option-btn text-left p-2.5 rounded-2xl border transition-all flex flex-col justify-between min-h-[58px] ${activeClasses}">
        <div class="flex items-center justify-between w-full mb-1.5">
          <span class="w-3.5 h-3.5 rounded-full shadow-inner border border-black/10 shrink-0" style="background-color: ${p.primary}"></span>
          <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-md ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">
            ${badge}
          </span>
        </div>
        <div class="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-tight break-words whitespace-normal">${name}</div>
      </button>
    `;
  }).join('');

  if (typeof grid.querySelectorAll === 'function') {
    grid.querySelectorAll('.palette-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pId = btn.getAttribute('data-palette-id');
        if (pId) {
          applyPalette(pId);
        }
      });
    });
  }
}

function initPalette() {
  applyPalette(state.palette, false);
}

// Demo Preview Banner controller
function updateDemoBanner() {
  const banner = document.getElementById('demo-mode-banner');
  if (banner) {
    if (state.isDemo && state.transactions.length > 0) {
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }
}

// ================= CALCULATOR KEYPAD CONTROLLER =================

// Safe arithmetic evaluator supporting +, -, ×, ÷ (*, /) with order of operations
function isDivisionByZeroExpr(exprStr) {
  if (!exprStr || typeof exprStr !== 'string') return false;
  return /[÷/]\s*(?:0+(?:\.0*)?|\.0+)(?:$|\s|[+\-×÷*/])/.test(exprStr);
}

function evaluateExpression(exprStr) {
  if (!exprStr || typeof exprStr !== 'string') return null;
  var s = exprStr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\s+/g, '');
  if (!s) return null;
  s = s.replace(/[+\-*/.]+$/, ''); // Strip trailing operators for partial evaluation
  if (!s) return null;

  var tokens = [];
  var i = 0;
  while (i < s.length) {
    var ch = s[i];
    if ('+-*/'.indexOf(ch) !== -1) {
      if (ch === '-' && (tokens.length === 0 || ['+', '-', '*', '/'].indexOf(tokens[tokens.length - 1]) !== -1)) {
        var numStr = '-';
        i++;
        while (i < s.length && /[0-9.]/.test(s[i])) {
          numStr += s[i];
          i++;
        }
        if (!/^-(?:\d+(?:\.\d*)?|\.\d+)$/.test(numStr)) return null;
        var val = parseFloat(numStr);
        if (isNaN(val)) return null;
        tokens.push(val);
        continue;
      }
      tokens.push(ch);
      i++;
    } else if (/[0-9.]/.test(ch)) {
      var numStr = '';
      while (i < s.length && /[0-9.]/.test(s[i])) {
        numStr += s[i];
        i++;
      }
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(numStr)) return null;
      var val = parseFloat(numStr);
      if (isNaN(val)) return null;
      tokens.push(val);
    } else {
      return null;
    }
  }

  if (tokens.length === 0) return null;

  // Pass 1: Multiplication and Division
  var pass1 = [];
  var k = 0;
  while (k < tokens.length) {
    var token = tokens[k];
    if (token === '*' || token === '/') {
      var prev = pass1.pop();
      var next = tokens[k + 1];
      if (typeof prev !== 'number' || typeof next !== 'number') return null;
      if (token === '/' && next === 0) return null; // Division by zero
      var res = token === '*' ? prev * next : prev / next;
      pass1.push(res);
      k += 2;
    } else {
      pass1.push(token);
      k++;
    }
  }

  // Pass 2: Addition and Subtraction
  var result = pass1[0];
  if (typeof result !== 'number') return null;
  var m = 1;
  while (m < pass1.length) {
    var op = pass1[m];
    var next = pass1[m + 1];
    if (typeof next !== 'number') return null;
    if (op === '+') result += next;
    else if (op === '-') result -= next;
    else return null;
    m += 2;
  }

  if (isNaN(result) || !isFinite(result)) return null;
  return Math.round(result * 10000) / 10000;
}

// Updates live calculation preview under amount input
function updateCalcPreview() {
  const input = document.getElementById('input-amount');
  const preview = document.getElementById('calc-preview');
  if (!input || !preview) return;

  const val = (input.value || '').trim();
  const dict = I18N[state?.lang || 'en'] || I18N.en;

  updateKeypadEqualBtn();
  updateModalFxPreview();

  if (!val) {
    preview.textContent = '';
    return;
  }

  // Check if expression contains an operator (besides standalone leading minus)
  const hasOperator = /[+\-×÷*/]/.test(val) && val !== '-';
  if (!hasOperator) {
    preview.textContent = '';
    return;
  }

  // Division by zero check
  if (isDivisionByZeroExpr(val)) {
    preview.textContent = dict.calcDivZero;
    return;
  }

  const result = evaluateExpression(val);
  if (result !== null && !isNaN(result)) {
    const cleanNum = parseFloat(result.toFixed(2));
    preview.textContent = `= ${cleanNum.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  } else {
    preview.textContent = dict.calcInvalidExpr;
  }
}

// Dynamically updates calculator equal button between Calculate (=) and Save (✓)
function updateKeypadEqualBtn() {
  const input = document.getElementById('input-amount');
  const equalBtn = document.getElementById('calc-key-equal');
  const icon = document.getElementById('calc-key-equal-icon');
  const label = document.getElementById('calc-key-equal-label');
  if (!equalBtn || !input) return;

  const val = (input.value || '').trim();
  const dict = I18N[state?.lang || 'en'] || I18N.en;
  const hasOperator = /[+\-×÷*/]/.test(val) && val !== '-';

  if (hasOperator) {
    equalBtn.setAttribute('data-calc', '=');
    equalBtn.setAttribute('aria-label', 'Calculate');
    equalBtn.className = 'calc-key row-span-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl shadow-md shadow-indigo-600/30 active:scale-95 transition flex flex-col items-center justify-center cursor-pointer';
    if (icon) {
      icon.textContent = '=';
      icon.className = 'text-xl font-black leading-none';
    }
    if (label) {
      label.classList.add('hidden');
    }
  } else {
    equalBtn.setAttribute('data-calc', 'save');
    const isIncome = state.modalType === 'income';
    equalBtn.setAttribute('aria-label', isIncome ? (dict.saveIncome || 'Save Income') : (dict.saveExpense || 'Save Expense'));
    if (isIncome) {
      equalBtn.className = 'calc-key row-span-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/30 active:scale-95 transition flex flex-col items-center justify-center gap-0.5 cursor-pointer border border-emerald-500/40';
    } else {
      equalBtn.className = 'calc-key row-span-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-600/30 active:scale-95 transition flex flex-col items-center justify-center gap-0.5 cursor-pointer border border-rose-500/40';
    }
    if (icon) {
      icon.textContent = '✓';
      icon.className = 'text-base font-black leading-none';
    }
    if (label) {
      label.classList.remove('hidden');
      label.textContent = dict.calcKeypadSave || (state?.lang === 'zh-TW' ? '儲存' : 'Save');
    }
  }
}

// Toggles visibility of the interactive keypad and updates input mode
function setKeypadVisible(visible) {
  state.isKeypadVisible = visible;
  const keypad = document.getElementById('calc-keypad');
  const toggleText = document.getElementById('toggle-keypad-text');
  const inputAmount = document.getElementById('input-amount');
  const dict = I18N[state?.lang || 'en'] || I18N.en;

  if (keypad && keypad.classList) {
    if (visible) {
      keypad.classList.remove('hidden');
    } else {
      keypad.classList.add('hidden');
    }
  }

  if (toggleText) {
    toggleText.textContent = visible ? dict.calcToggleHide : dict.calcToggleShow;
  }

  if (inputAmount && typeof inputAmount.setAttribute === 'function') {
    inputAmount.setAttribute('inputmode', visible ? 'none' : 'decimal');
  }
}

// Handles tap/click on calculator keys
function handleCalcInput(key) {
  const input = document.getElementById('input-amount');
  if (!input) return;

  let val = input.value || '';

  if (key === 'clear') {
    input.value = '';
    updateCalcPreview();
    updateKeypadEqualBtn();
    return;
  }

  if (key === 'backspace') {
    if (val.length > 0) {
      if (/\s[+\-×÷*/]\s$/.test(val)) {
        val = val.slice(0, -3);
      } else if (/\s$/.test(val)) {
        val = val.trimEnd().slice(0, -1);
      } else {
        val = val.slice(0, -1);
      }
      input.value = val;
    }
    updateCalcPreview();
    updateKeypadEqualBtn();
    return;
  }

  if (key === '=') {
    const trimmed = val.trim();
    if (!trimmed) return;
    const evaluated = evaluateExpression(trimmed);
    if (evaluated !== null && !isNaN(evaluated)) {
      const cleanNum = parseFloat(evaluated.toFixed(2));
      input.value = cleanNum.toString();
      const preview = document.getElementById('calc-preview');
      if (preview) preview.textContent = '';
    }
    updateKeypadEqualBtn();
    return;
  }

  if (key === 'save') {
    const trimmed = val.trim();
    if (/[+\-×÷*/]/.test(trimmed) && trimmed !== '-') {
      const evaluated = evaluateExpression(trimmed);
      if (evaluated !== null && !isNaN(evaluated)) {
        input.value = parseFloat(evaluated.toFixed(2)).toString();
      }
    }
    const form = document.getElementById('transaction-form');
    if (form) {
      if (typeof form.requestSubmit === 'function') {
        form.requestSubmit();
      } else {
        form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    }
    return;
  }

  // Operators (+, -, ×, ÷)
  const isOperator = ['+', '-', '×', '÷', '*', '/'].indexOf(key) !== -1;
  const displayOp = key === '*' ? '×' : key === '/' ? '÷' : key;

  if (isOperator) {
    const trimmed = val.trim();
    if (!trimmed || trimmed === '0') {
      if (key === '-') {
        input.value = '-';
        updateCalcPreview();
        updateKeypadEqualBtn();
      }
      return;
    }
    // If ends with an operator, replace it
    if (/\s[+\-×÷*/]\s$/.test(val)) {
      val = val.replace(/\s[+\-×÷*/]\s$/, ` ${displayOp} `);
      input.value = val;
      updateCalcPreview();
      updateKeypadEqualBtn();
      return;
    }
    if (/[+\-×÷*/]$/.test(trimmed)) {
      val = trimmed.replace(/[+\-×÷*/]$/, `${displayOp}`);
      input.value = val + ' ';
      updateCalcPreview();
      updateKeypadEqualBtn();
      return;
    }
    // Append operator with spacing for readability
    input.value = trimmed + ` ${displayOp} `;
    updateCalcPreview();
    updateKeypadEqualBtn();
    return;
  }

  // Decimal point (.)
  if (key === '.') {
    const trimmed = val.trim();
    if (!trimmed || trimmed === '0' || /\s[+\-×÷*/]\s$/.test(val)) {
      input.value = (!trimmed || trimmed === '0') ? '0.' : val + '0.';
      updateCalcPreview();
      updateKeypadEqualBtn();
      return;
    }
    // Check if current number segment already has a decimal
    const parts = trimmed.split(/[+\-×÷*/\s]+/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.indexOf('.') !== -1) {
      return;
    }
    input.value = val + '.';
    updateCalcPreview();
    updateKeypadEqualBtn();
    return;
  }

  // Digits (0-9)
  if (/^[0-9]$/.test(key)) {
    if (val === '0') {
      input.value = key;
    } else {
      input.value = val + key;
    }
    updateCalcPreview();
    updateKeypadEqualBtn();
  }
}

// Initialize Calculator Keypad Event Listeners
function initCalcKeypad() {
  const toggleBtn = document.getElementById('toggle-keypad-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      setKeypadVisible(!state.isKeypadVisible);
    });
  }

  const calcKeypad = document.getElementById('calc-keypad');
  if (calcKeypad) {
    calcKeypad.addEventListener('click', (e) => {
      const btn = e.target.closest && e.target.closest('.calc-key');
      if (!btn) return;
      const key = btn.getAttribute('data-calc');
      if (key) {
        handleCalcInput(key);
      }
    });
  }

  const inputAmount = document.getElementById('input-amount');
  if (inputAmount) {
    inputAmount.addEventListener('input', () => {
      updateCalcPreview();
    });

    inputAmount.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = (inputAmount.value || '').trim();
        if (/[+\-×÷*/]/.test(val)) {
          e.preventDefault();
          handleCalcInput('=');
        }
      }
    });
  }
}

// Initialize Elements
document.addEventListener('DOMContentLoaded', () => {
  normalizeDemoItems();
  initTheme();
  initPalette();
  initCurrency();
  initFoldScreenObserver();
  initEvents();
  initPwaServiceWorker();
  applyLanguage();
  updateDemoBanner();
  checkUrlShortcuts();
});

// URL Action and Parameter Handler (PWA Shortcuts & Automation)
function checkUrlShortcuts() {
  try {
    if (typeof window === 'undefined' || !window.location || !window.location.search) return;
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    const paramAmount = urlParams.get('amount');
    const paramNote = urlParams.get('note') || urlParams.get('title');
    const paramCategory = urlParams.get('category');

    if (!action && !paramAmount && !paramNote) return;

    if (action === 'quick-add' || action === 'quick-income' || paramAmount || paramNote) {
      setTimeout(() => {
        if (typeof window.openModal === 'function') {
          window.openModal(false);
          if (action === 'quick-income' && typeof setModalType === 'function') {
            setModalType('income');
          }
          if (paramAmount) {
            const amtInput = document.getElementById('input-amount');
            if (amtInput) amtInput.value = paramAmount;
          }
          if (paramNote) {
            const titleInput = document.getElementById('input-title');
            if (titleInput) titleInput.value = paramNote;
          }
          if (paramCategory && typeof selectCategory === 'function') {
            selectCategory(paramCategory);
          }
        }
        if (window.history && window.history.replaceState) {
          const cleanUrl = (window.location.pathname || '') + (window.location.hash || '');
          window.history.replaceState({}, document.title, cleanUrl);
        }
      }, 150);
    }
  } catch (err) {
    console.error('Shortcut handling error:', err);
  }
}

// Event Listeners Setup
function initEvents() {
  initCalcKeypad();

  // Language Switcher Toggle
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', toggleLanguage);
  }

  // Month Navigator
  document.getElementById('prev-month-btn').addEventListener('click', () => {
    state.currentDate.setMonth(state.currentDate.getMonth() - 1);
    render();
    checkDueRecurring();
  });
  document.getElementById('next-month-btn').addEventListener('click', () => {
    state.currentDate.setMonth(state.currentDate.getMonth() + 1);
    render();
    checkDueRecurring();
  });

  // Chart Type toggle
  document.getElementById('chart-tab-expense').addEventListener('click', () => {
    state.chartType = 'expense';
    updateChartTabs();
    renderChart();
  });
  document.getElementById('chart-tab-income').addEventListener('click', () => {
    state.chartType = 'income';
    updateChartTabs();
    renderChart();
  });

  // Filter Tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.className = 'filter-tab px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition';
      });
      e.target.className = 'filter-tab px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-sm transition';
      state.currentFilter = e.target.getAttribute('data-filter');
      renderTransactions();
    });
  });

  // Search input
  document.getElementById('search-input').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderTransactions();
  });

  // Modal Open, Edit & Close
  window.openModal = function(prefillRecurring = false) {
    document.getElementById('transaction-form').reset();
    document.getElementById('edit-id').value = '';
    modalRecDayTouched = false;
    const dict = I18N[state.lang] || I18N.en;
    const modalHeading = document.getElementById('modal-heading-text');
    if (modalHeading) modalHeading.textContent = dict.modalNewTitle;
    const modalSubmitBtn = document.getElementById('modal-submit-btn');
    if (modalSubmitBtn) modalSubmitBtn.textContent = dict.saveTransaction;

    const todayStr = getLocalDateString();
    document.getElementById('input-date').value = todayStr;
    setModalType('expense');
    
    // Set default currency to last used in modal (falling back to primary currency)
    const lastCurr = localStorage.getItem(DEFAULT_CURR_KEY) || state.currency || 'USD';
    const modalCurrSelect = document.getElementById('modal-currency-select');
    if (modalCurrSelect) modalCurrSelect.value = CURRENCIES[lastCurr] ? lastCurr : state.currency;

    setModalRecurring(Boolean(prefillRecurring));
    const modalRecFreq = document.getElementById('modal-rec-freq');
    if (modalRecFreq) modalRecFreq.value = 'monthly';
    const modalRecDay = document.getElementById('modal-rec-day');
    if (modalRecDay) {
      const parts = todayStr.split('-');
      modalRecDay.value = parts.length === 3 ? parseInt(parts[2], 10) : new Date().getDate();
    }
    const modalRecWeekday = document.getElementById('modal-rec-weekday');
    if (modalRecWeekday) {
      const todayDate = new Date();
      const jsDay = todayDate.getDay();
      modalRecWeekday.value = jsDay === 0 ? '7' : String(jsDay);
    }
    updateModalRecScheduleUI('monthly');

    document.getElementById('input-amount').value = '';
    const calcPrev = document.getElementById('calc-preview');
    if (calcPrev) calcPrev.textContent = '';
    updateKeypadEqualBtn();
    updateModalFxPreview();
    setKeypadVisible(false);

    document.getElementById('add-modal').classList.remove('hidden');
    document.getElementById('add-modal').classList.add('flex');
    if (typeof document.activeElement !== 'undefined' && document.activeElement) {
      lastFocusedBeforeModal = document.activeElement;
    }
    setTimeout(() => document.getElementById('input-amount').focus(), 100);
  };

  window.closeModal = function() {
    const calcPrev = document.getElementById('calc-preview');
    if (calcPrev) calcPrev.textContent = '';
    const fxPrev = document.getElementById('fx-conversion-preview');
    if (fxPrev) {
      fxPrev.classList.add('hidden');
      fxPrev.textContent = '';
    }
    document.getElementById('add-modal').classList.add('hidden');
    document.getElementById('add-modal').classList.remove('flex');
    const acList = document.getElementById('autocomplete-list');
    if (acList) acList.classList.add('hidden');
    const titleEl = document.getElementById('input-title');
    if (titleEl) titleEl.setAttribute('aria-expanded', 'false');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  };

  window.openEditModal = function(id) {
    const tx = state.transactions.find(t => t.id === id);
    if (!tx) return;
    if (typeof document.activeElement !== 'undefined' && document.activeElement) {
      lastFocusedBeforeModal = document.activeElement;
    }
    const dict = I18N[state.lang] || I18N.en;

    document.getElementById('transaction-form').reset();
    document.getElementById('edit-id').value = tx.id;
    modalRecDayTouched = false;

    const calcPrev = document.getElementById('calc-preview');
    if (calcPrev) calcPrev.textContent = '';
    setKeypadVisible(false);

    const modalHeading = document.getElementById('modal-heading-text');
    if (modalHeading) modalHeading.textContent = dict.modalEditTitle;

    const modalSubmitBtn = document.getElementById('modal-submit-btn');
    if (modalSubmitBtn) modalSubmitBtn.textContent = dict.updateTransaction;

    document.getElementById('input-title').value = getItemTitle(tx);
    document.getElementById('input-amount').value = tx.amount;
    document.getElementById('input-date').value = tx.date;
    updateKeypadEqualBtn();

    const modalCurrSelect = document.getElementById('modal-currency-select');
    if (modalCurrSelect) {
      modalCurrSelect.value = tx.currency || state.currency || 'USD';
    }
    updateModalFxPreview();

    setModalType(tx.type);
    selectCategory(tx.category);

    const modalRecFreq = document.getElementById('modal-rec-freq');
    const modalRecDay = document.getElementById('modal-rec-day');
    const modalRecWeekday = document.getElementById('modal-rec-weekday');

    if (tx.recurringId) {
      setModalRecurring(true);
      const rule = state.recurring.find(r => r.id === tx.recurringId);
      if (rule) {
        const freq = rule.freq || 'monthly';
        if (modalRecFreq) modalRecFreq.value = freq;
        if (freq === 'weekly') {
          if (modalRecWeekday) modalRecWeekday.value = String(rule.day || 1);
        } else {
          if (modalRecDay) modalRecDay.value = rule.day || 1;
        }
        updateModalRecScheduleUI(freq);
      } else {
        if (modalRecFreq) modalRecFreq.value = 'monthly';
        if (modalRecDay) {
          const d = tx.date ? parseInt(tx.date.split('-')[2], 10) : 1;
          modalRecDay.value = d;
        }
        updateModalRecScheduleUI('monthly');
      }
    } else {
      setModalRecurring(false);
      if (modalRecFreq) modalRecFreq.value = 'monthly';
      if (modalRecDay) {
        const d = tx.date ? parseInt(tx.date.split('-')[2], 10) : 1;
        modalRecDay.value = d;
      }
      updateModalRecScheduleUI('monthly');
    }

    document.getElementById('add-modal').classList.remove('hidden');
    document.getElementById('add-modal').classList.add('flex');
    setTimeout(() => document.getElementById('input-amount').focus(), 100);
  };

  document.getElementById('open-add-modal-btn').addEventListener('click', () => window.openModal(false));
  document.getElementById('close-add-modal-btn').addEventListener('click', window.closeModal);

  const modalCurrSelectEl = document.getElementById('modal-currency-select');
  if (modalCurrSelectEl) {
    modalCurrSelectEl.addEventListener('change', () => {
      updateModalFxPreview();
    });
  }

  // Modal Type Switchers
  document.getElementById('type-expense-btn').addEventListener('click', () => setModalType('expense'));
  document.getElementById('type-income-btn').addEventListener('click', () => setModalType('income'));

  // Recurring toggle buttons in Quick Add Modal
  const modalRecNoBtn = document.getElementById('modal-rec-no-btn');
  if (modalRecNoBtn) {
    modalRecNoBtn.addEventListener('click', () => setModalRecurring(false));
  }
  const modalRecYesBtn = document.getElementById('modal-rec-yes-btn');
  if (modalRecYesBtn) {
    modalRecYesBtn.addEventListener('click', () => setModalRecurring(true));
  }

  // Date change syncs to recurring day
  const inputDate = document.getElementById('input-date');
  if (inputDate) {
    inputDate.addEventListener('change', () => {
      if (inputDate.value) {
        const parts = inputDate.value.split('-');
        if (parts.length === 3) {
          if (!modalRecDayTouched) {
            const d = parseInt(parts[2], 10);
            const modalRecDay = document.getElementById('modal-rec-day');
            if (modalRecDay && d >= 1 && d <= 31) {
              modalRecDay.value = d;
            }
          }
          if (!modalRecDayTouched) {
            const dt = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            const jsDay = dt.getDay();
            const modalRecWeekday = document.getElementById('modal-rec-weekday');
            if (modalRecWeekday) {
              modalRecWeekday.value = jsDay === 0 ? '7' : String(jsDay);
            }
          }
        }
      }
    });
  }

  const modalRecFreq = document.getElementById('modal-rec-freq');
  if (modalRecFreq) {
    modalRecFreq.addEventListener('change', () => {
      const freq = modalRecFreq.value;
      updateModalRecScheduleUI(freq);
      if (freq === 'weekly') {
        const inDate = document.getElementById('input-date');
        const modalRecWeekday = document.getElementById('modal-rec-weekday');
        if (inDate && inDate.value && modalRecWeekday) {
          const parts = inDate.value.split('-');
          if (parts.length === 3) {
            const dt = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            const jsDay = dt.getDay();
            modalRecWeekday.value = jsDay === 0 ? '7' : String(jsDay);
          }
        }
      }
    });
  }

  const modalRecDayInput = document.getElementById('modal-rec-day');
  if (modalRecDayInput) {
    modalRecDayInput.addEventListener('input', () => {
      modalRecDayTouched = true;
    });
  }

  const modalRecWeekdaySelect = document.getElementById('modal-rec-weekday');
  if (modalRecWeekdaySelect) {
    modalRecWeekdaySelect.addEventListener('change', () => {
      modalRecDayTouched = true;
    });
  }

  // Autocomplete Input Handling
  const titleInput = document.getElementById('input-title');
  const autocompleteList = document.getElementById('autocomplete-list');
  let activeAutocompleteIndex = -1;

  const hideAutocomplete = () => {
    autocompleteList.classList.add('hidden');
    titleInput.setAttribute('aria-expanded', 'false');
    activeAutocompleteIndex = -1;
  };

  const selectAutocompleteEl = (el) => {
    if (!el) return;
    titleInput.value = el.getAttribute('data-title');
    const selectedType = el.getAttribute('data-type');
    const selectedCat = el.getAttribute('data-category');
    const recentAmt = el.getAttribute('data-amount');
    const itemCurr = el.getAttribute('data-currency');

    setModalType(selectedType);
    selectCategory(selectedCat);

    const modalCurrSelect = document.getElementById('modal-currency-select');
    if (itemCurr && modalCurrSelect) {
      modalCurrSelect.value = itemCurr;
    }

    if (el.getAttribute('data-is-recurring') === 'true') {
      setModalRecurring(true);
      const f = el.getAttribute('data-freq') || 'monthly';
      const d = el.getAttribute('data-day');
      if (document.getElementById('modal-rec-freq')) document.getElementById('modal-rec-freq').value = f;
      if (f === 'weekly') {
        if (d && document.getElementById('modal-rec-weekday')) {
          document.getElementById('modal-rec-weekday').value = d;
          modalRecDayTouched = true;
        }
      } else {
        if (d && document.getElementById('modal-rec-day')) {
          document.getElementById('modal-rec-day').value = d;
          modalRecDayTouched = true;
        }
      }
      updateModalRecScheduleUI(f);
    }

    if (!document.getElementById('input-amount').value || document.getElementById('input-amount').value === '0') {
      document.getElementById('input-amount').value = recentAmt;
      updateCalcPreview();
    } else {
      updateModalFxPreview();
    }
    hideAutocomplete();
  };

  const updateAutocompleteActiveStyles = () => {
    const items = autocompleteList.querySelectorAll('.auto-item');
    items.forEach((el, idx) => {
      const isActive = idx === activeAutocompleteIndex;
      el.setAttribute('aria-selected', isActive ? 'true' : 'false');
      el.classList.toggle('bg-indigo-50', isActive);
      el.classList.toggle('dark:bg-slate-700/80', isActive);
      if (isActive && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  titleInput.addEventListener('input', (e) => {
    const query = e.target.value;
    const matches = getAutocompleteSuggestions(query);
    if (matches.length === 0) {
      hideAutocomplete();
      return;
    }

    activeAutocompleteIndex = -1;
    autocompleteList.innerHTML = matches.map((item, idx) => {
      const cat = getCategoryMeta(item.type, item.category, item.title);
      const itemSym = (CURRENCIES[item.currency] && CURRENCIES[item.currency].symbol) || '$';
      const typeLabel = item.type === 'expense' 
        ? (state.lang === 'en' ? 'Expense' : '支出') 
        : (state.lang === 'en' ? 'Income' : '收入');
      const recBadge = item.isRecurring ? (state.lang === 'en' ? ' · 🔄 Recurring' : ' · 🔄 固定週期') : '';
      const safeTitle = escapeHtml(item.title);
      const safeCat = escapeHtml(item.category);
      const safeType = escapeHtml(item.type);
      const safeCurr = escapeHtml(item.currency || 'USD');
      const safeCatName = escapeHtml(cat.name);

      return `
        <div role="option" aria-selected="false" data-index="${idx}" class="auto-item px-3 py-2.5 hover:bg-indigo-50 dark:hover:bg-slate-700/80 cursor-pointer flex items-center justify-between transition"
             data-title="${safeTitle}" data-category="${safeCat}" data-type="${safeType}" data-amount="${escapeHtml(item.amount)}" data-currency="${safeCurr}"
             data-is-recurring="${item.isRecurring ? 'true' : 'false'}" data-freq="${escapeHtml(item.freq || 'monthly')}" data-day="${escapeHtml(item.day || '')}">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg flex items-center justify-center text-sm" style="background:${escapeHtml(cat.bg)}">${escapeHtml(cat.icon)}</span>
            <div>
              <div class="text-xs font-bold text-slate-800 dark:text-slate-100">${safeTitle}</div>
              <div class="text-[10px] text-slate-400">${safeCatName} · ${escapeHtml(typeLabel)}${escapeHtml(recBadge)}</div>
            </div>
          </div>
          <div class="text-xs font-semibold ${item.type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}">
            ${escapeHtml(itemSym)} ${escapeHtml(formatMoney(item.amount, item.currency))}
          </div>
        </div>
      `;
    }).join('');

    autocompleteList.classList.remove('hidden');
    titleInput.setAttribute('aria-expanded', 'true');

    autocompleteList.querySelectorAll('.auto-item').forEach(el => {
      el.addEventListener('click', () => selectAutocompleteEl(el));
    });
  });

  titleInput.addEventListener('keydown', (e) => {
    if (autocompleteList.classList.contains('hidden')) return;
    const items = autocompleteList.querySelectorAll('.auto-item');
    if (items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeAutocompleteIndex = (activeAutocompleteIndex + 1) % items.length;
      updateAutocompleteActiveStyles();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeAutocompleteIndex = activeAutocompleteIndex <= 0 ? items.length - 1 : activeAutocompleteIndex - 1;
      updateAutocompleteActiveStyles();
    } else if (e.key === 'Enter' && activeAutocompleteIndex >= 0) {
      e.preventDefault();
      selectAutocompleteEl(items[activeAutocompleteIndex]);
    }
  });

  document.addEventListener('click', (e) => {
    if (!titleInput.contains(e.target) && !autocompleteList.contains(e.target)) {
      hideAutocomplete();
    }
  });

  // Submit Transaction Form (Add or Edit)
  document.getElementById('transaction-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-id').value;
    const title = document.getElementById('input-title').value.trim();
    const rawAmt = (document.getElementById('input-amount').value || '').trim();
    const dict = I18N[state.lang] || I18N.en;

    // Check division by zero
    if (isDivisionByZeroExpr(rawAmt)) {
      showToast(dict.calcDivZero, { variant: 'error' });
      return;
    }

    if (!rawAmt) {
      showToast(dict.amountMustBePositive, { variant: 'error' });
      return;
    }

    if (/[+\-×÷*/]\s*$/.test(rawAmt)) {
      showToast(dict.calcInvalidExpr, { variant: 'error' });
      return;
    }

    const evaluated = evaluateExpression(rawAmt);
    if (evaluated === null || isNaN(evaluated) || !isFinite(evaluated)) {
      showToast(dict.calcInvalidExpr, { variant: 'error' });
      return;
    }

    const amount = parseFloat(evaluated.toFixed(2));
    if (amount <= 0) {
      showToast(dict.amountMustBePositive, { variant: 'error' });
      return;
    }
    document.getElementById('input-amount').value = amount;
    const date = document.getElementById('input-date').value;
    const currency = document.getElementById('modal-currency-select').value || 'USD';
    const isRecurring = Boolean(state.modalIsRecurring);
    const recFreq = document.getElementById('modal-rec-freq')?.value || 'monthly';
    let recDay = 1;
    if (recFreq === 'weekly') {
      recDay = parseInt(document.getElementById('modal-rec-weekday')?.value, 10) || 1;
    } else {
      recDay = parseInt(document.getElementById('modal-rec-day')?.value, 10);
      if (isNaN(recDay) || recDay < 1) {
        recDay = date ? parseInt(date.split('-')[2], 10) : 1;
      }
      if (recDay > 31) recDay = 31;
    }

    // Remember currency for next time
    localStorage.setItem(DEFAULT_CURR_KEY, currency);

    if (editId) {
      const idx = state.transactions.findIndex(t => t.id === editId);
      if (idx !== -1) {
        const existingTx = state.transactions[idx];
        let recId = existingTx.recurringId;

        if (isRecurring) {
          const recTitle = title || getCategoryMeta(state.modalType, state.selectedCategory).name;
          if (recId) {
            const rIdx = state.recurring.findIndex(r => r.id === recId);
            if (rIdx !== -1) {
              const existingRule = state.recurring[rIdx];
              const updatedRule = {
                ...existingRule,
                currency,
                amount,
                type: state.modalType,
                category: state.selectedCategory,
                freq: recFreq,
                day: recDay
              };
              applyEditedTitle(updatedRule, existingRule, recTitle);
              state.recurring[rIdx] = updatedRule;
            } else {
              const newRule = {
                id: recId,
                title: recTitle,
                currency,
                amount,
                type: state.modalType,
                category: state.selectedCategory,
                freq: recFreq,
                day: recDay
              };
              if (state.lang === 'zh-TW') newRule.title_tw = recTitle;
              state.recurring.push(newRule);
            }
          } else {
            recId = generateId('rec');
            const newRule = {
              id: recId,
              title: recTitle,
              currency,
              amount,
              type: state.modalType,
              category: state.selectedCategory,
              freq: recFreq,
              day: recDay
            };
            if (state.lang === 'zh-TW') newRule.title_tw = recTitle;
            if (recFreq === 'weekly' && date) newRule.startDate = date;
            state.recurring.push(newRule);
          }
        } else {
          recId = undefined;
        }

        const updatedTx = {
          ...existingTx,
          amount,
          type: state.modalType,
          category: state.selectedCategory,
          currency,
          date
        };
        applyEditedTitle(updatedTx, existingTx, title);

        if (currency === state.currency) {
          delete updatedTx.fxRate;
          delete updatedTx.fxBase;
        } else if (existingTx.currency === currency && existingTx.fxBase === state.currency && Number(existingTx.fxRate) > 0) {
          updatedTx.fxRate = Number(existingTx.fxRate);
          updatedTx.fxBase = state.currency;
        } else {
          updatedTx.fxRate = getExchangeRate(currency, state.currency);
          updatedTx.fxBase = state.currency;
        }

        if (recId) {
          updatedTx.recurringId = recId;
        } else {
          delete updatedTx.recurringId;
        }

        state.transactions[idx] = updatedTx;
      }
    } else {
      let recId = undefined;
      if (isRecurring) {
        const recTitle = title || getCategoryMeta(state.modalType, state.selectedCategory).name;
        recId = generateId('rec');
        const newRule = {
          id: recId,
          title: recTitle,
          currency,
          amount,
          type: state.modalType,
          category: state.selectedCategory,
          freq: recFreq,
          day: recDay
        };
        if (state.lang === 'zh-TW') {
          newRule.title_tw = recTitle;
        }
        if (recFreq === 'weekly' && date) {
          newRule.startDate = date;
        }
        state.recurring.push(newRule);
      }

      const newTx = {
        id: generateId('tx'),
        title,
        amount,
        type: state.modalType,
        category: state.selectedCategory,
        currency,
        date,
        createdAt: Date.now()
      };
      if (currency !== state.currency) {
        newTx.fxRate = getExchangeRate(currency, state.currency);
        newTx.fxBase = state.currency;
      }
      if (recId) {
        newTx.recurringId = recId;
      }
      if (state.lang === 'zh-TW' && title) {
        newTx.title_tw = title;
      }
      state.transactions.unshift(newTx);
    }

    state.isDemo = false;
    localStorage.setItem('pocketflow_is_demo', 'false');
    updateDemoBanner();

    persistData();
    renderRecurringList();
    checkDueRecurring();
    window.closeModal();
  });

  // Recurring Modal
  const recModal = document.getElementById('recurring-modal');
  const openRecModal = () => {
    if (typeof document.activeElement !== 'undefined' && document.activeElement) {
      lastFocusedBeforeModal = document.activeElement;
    }
    cancelEditRecurring();
    setRecurringFormVisible(state.recurring.length === 0);
    renderRecurringList();
    recModal.classList.remove('hidden');
    recModal.classList.add('flex');
    const bodyEl = document.getElementById('rec-modal-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  };
  const closeRecModal = () => {
    cancelEditRecurring();
    recModal.classList.add('hidden');
    recModal.classList.remove('flex');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  };

  document.getElementById('open-recurring-modal-btn').addEventListener('click', openRecModal);
  document.getElementById('close-recurring-modal-btn').addEventListener('click', closeRecModal);

  const recToggleFormBtn = document.getElementById('rec-toggle-form-btn');
  if (recToggleFormBtn) {
    recToggleFormBtn.addEventListener('click', () => {
      const formEl = document.getElementById('recurring-form');
      const isHidden = !formEl || formEl.classList.contains('hidden');
      if (isHidden) {
        cancelEditRecurring({ keepOpen: true });
        setRecurringFormVisible(true, { scrollIntoView: true });
        const titleInputEl = document.getElementById('rec-title');
        if (titleInputEl) setTimeout(() => titleInputEl.focus(), 50);
      } else {
        cancelEditRecurring();
        setRecurringFormVisible(false);
      }
    });
  }

  // Custom Categories Modal Event Listeners
  const modalManageCatBtn = document.getElementById('modal-manage-cat-btn');
  if (modalManageCatBtn) {
    modalManageCatBtn.addEventListener('click', () => {
      openCustomCategoryModal(state.modalType, { selectIntoAddModal: true });
    });
  }

  const settingsOpenCatBtn = document.getElementById('settings-open-cat-btn');
  if (settingsOpenCatBtn) {
    settingsOpenCatBtn.addEventListener('click', () => {
      openCustomCategoryModal('expense', { selectIntoAddModal: false });
    });
  }

  const closeCustomCatBtn = document.getElementById('close-custom-cat-modal-btn');
  if (closeCustomCatBtn) {
    closeCustomCatBtn.addEventListener('click', closeCustomCategoryModal);
  }

  const customCatModalEl = document.getElementById('custom-category-modal');
  if (customCatModalEl) {
    customCatModalEl.addEventListener('click', (e) => {
      if (e.target === customCatModalEl) closeCustomCategoryModal();
    });
  }

  const customCatTabExp = document.getElementById('custom-cat-tab-expense');
  if (customCatTabExp) {
    customCatTabExp.addEventListener('click', () => setCustomCatModalType('expense'));
  }

  const customCatTabInc = document.getElementById('custom-cat-tab-income');
  if (customCatTabInc) {
    customCatTabInc.addEventListener('click', () => setCustomCatModalType('income'));
  }

  const customCatIconInput = document.getElementById('custom-cat-icon-input');
  if (customCatIconInput) {
    customCatIconInput.addEventListener('input', (e) => {
      const val = (e.target.value || '').trim();
      state.customCatSelectedIcon = val || '🏷️';
      updateCustomCatPreview();
      highlightCustomCatEmojiSelection();
    });
  }

  const customCatCancelBtn = document.getElementById('custom-cat-cancel-edit-btn');
  if (customCatCancelBtn) {
    customCatCancelBtn.addEventListener('click', cancelEditCustomCategory);
  }

  const customCatForm = document.getElementById('custom-category-form');
  if (customCatForm) {
    customCatForm.addEventListener('submit', handleCustomCategorySubmit);
  }

  const addModalEl = document.getElementById('add-modal');
  if (addModalEl) {
    addModalEl.addEventListener('click', (e) => {
      if (e.target === addModalEl) window.closeModal();
    });
  }
  if (recModal) {
    recModal.addEventListener('click', (e) => {
      if (e.target === recModal) closeRecModal();
    });
  }

  const confirmModalEl = document.getElementById('confirm-modal');
  const confirmOkBtn = document.getElementById('confirm-modal-ok-btn');
  const confirmCancelBtn = document.getElementById('confirm-modal-cancel-btn');
  if (confirmOkBtn) confirmOkBtn.addEventListener('click', () => resolveConfirmDialog(true));
  if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', () => resolveConfirmDialog(false));
  if (confirmModalEl) {
    confirmModalEl.addEventListener('click', (e) => {
      if (e.target === confirmModalEl) resolveConfirmDialog(false);
    });
  }

  const recQuickAddBtn = document.getElementById('rec-quick-add-btn');
  if (recQuickAddBtn) {
    recQuickAddBtn.addEventListener('click', () => {
      closeRecModal();
      window.openModal(true);
    });
  }

  // Recurring Type change updates category dropdown
  const recTypeSelect = document.getElementById('rec-type');
  if (recTypeSelect) {
    recTypeSelect.addEventListener('change', () => updateRecCategoryOptions());
  }

  // Recurring Frequency change updates schedule UI
  const recFreqSelect = document.getElementById('rec-freq');
  if (recFreqSelect) {
    recFreqSelect.addEventListener('change', () => {
      updateRecScheduleUI(recFreqSelect.value);
    });
  }

  // Recurring Cancel Edit Button
  const recCancelBtn = document.getElementById('rec-cancel-edit-btn');
  if (recCancelBtn) {
    recCancelBtn.addEventListener('click', () => {
      cancelEditRecurring();
      setRecurringFormVisible(false);
    });
  }

  // Global Escape key handler to close active modals or autocomplete
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const confirmModal = document.getElementById('confirm-modal');
      if (confirmModal && !confirmModal.classList.contains('hidden')) {
        resolveConfirmDialog(false);
        return;
      }
      const customCatModal = document.getElementById('custom-category-modal');
      if (customCatModal && !customCatModal.classList.contains('hidden')) {
        closeCustomCategoryModal();
        return;
      }
      const autocompleteList = document.getElementById('autocomplete-list');
      if (autocompleteList && !autocompleteList.classList.contains('hidden')) {
        autocompleteList.classList.add('hidden');
        const titleEl = document.getElementById('input-title');
        if (titleEl) titleEl.setAttribute('aria-expanded', 'false');
        return;
      }
      const addModal = document.getElementById('add-modal');
      if (addModal && !addModal.classList.contains('hidden')) {
        window.closeModal();
        return;
      }
      const recModal = document.getElementById('recurring-modal');
      if (recModal && !recModal.classList.contains('hidden')) {
        closeRecModal();
        return;
      }
      const settingsModal = document.getElementById('settings-modal');
      if (settingsModal && !settingsModal.classList.contains('hidden')) {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
          lastFocusedBeforeModal.focus();
          lastFocusedBeforeModal = null;
        }
        return;
      }
    }
  });

  // Settings Modal Handlers
  const settingsModal = document.getElementById('settings-modal');
  const closeSettingsModal = () => {
    settingsModal.classList.add('hidden');
    settingsModal.classList.remove('flex');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  };
  document.getElementById('open-settings-btn').addEventListener('click', () => {
    if (typeof document.activeElement !== 'undefined' && document.activeElement) {
      lastFocusedBeforeModal = document.activeElement;
    }
    renderFxRatesUI();
    updateCustomCatSettingsCount();
    updateGoogleDriveStatusUI();
    updateSafetySnapshotUI();
    checkGoogleDriveSyncStatus();
    settingsModal.classList.remove('hidden');
    settingsModal.classList.add('flex');
  });
  document.getElementById('close-settings-modal-btn').addEventListener('click', closeSettingsModal);
  if (settingsModal) {
    settingsModal.addEventListener('click', (e) => {
      if (e.target === settingsModal) closeSettingsModal();
    });
  }

  // FEATURE: Primary Currency & Reference FX Settings
  const settingsBaseCurrency = document.getElementById('settings-base-currency');
  if (settingsBaseCurrency) {
    settingsBaseCurrency.addEventListener('change', (e) => {
      const nextCurr = e.target.value;
      if (!CURRENCIES[nextCurr]) return;
      state.currency = nextCurr;
      localStorage.setItem(DEFAULT_CURR_KEY, nextCurr);
      persistData();
      initCurrency();
      renderFxRatesUI();
      renderRecurringList();
    });
  }

  const fxSyncBtn = document.getElementById('fx-sync-btn');
  if (fxSyncBtn) {
    fxSyncBtn.addEventListener('click', () => {
      syncLatestFxRates();
    });
  }

  const fxToggleRatesBtn = document.getElementById('fx-toggle-rates-btn');
  const fxRatesPanel = document.getElementById('fx-rates-panel');
  if (fxToggleRatesBtn && fxRatesPanel) {
    fxToggleRatesBtn.addEventListener('click', () => {
      fxRatesPanel.classList.toggle('hidden');
    });
  }

  const fxSaveRatesBtn = document.getElementById('fx-save-rates-btn');
  if (fxSaveRatesBtn) {
    fxSaveRatesBtn.addEventListener('click', () => {
      const dict = I18N[state.lang] || I18N.en;
      const nextRates = { ...state.fxRates, USD: 1 };
      let hasInvalid = false;
      document.querySelectorAll('.fx-rate-input').forEach(inp => {
        const code = inp.getAttribute('data-fx-code');
        const val = Number(inp.value);
        if (!code || !Number.isFinite(val) || val <= 0) {
          hasInvalid = true;
        } else {
          nextRates[code] = val;
        }
      });
      if (hasInvalid) {
        showToast(dict.fxInvalidRate, { variant: 'error' });
        return;
      }
      saveFxRates(nextRates, new Date().toISOString());
      renderFxRatesUI();
      render();
      updateModalFxPreview();
      showToast(dict.fxSavedRates, { variant: 'success' });
    });
  }

  const fxResetRatesBtn = document.getElementById('fx-reset-rates-btn');
  if (fxResetRatesBtn) {
    fxResetRatesBtn.addEventListener('click', () => {
      const dict = I18N[state.lang] || I18N.en;
      saveFxRates(DEFAULT_FX_RATES, null);
      renderFxRatesUI();
      render();
      updateModalFxPreview();
      showToast(dict.fxSavedRates, { variant: 'success' });
    });
  }

  const settingsRecBtn = document.getElementById('settings-open-rec-btn');
  if (settingsRecBtn) {
    settingsRecBtn.addEventListener('click', () => {
      settingsModal.classList.add('hidden');
      settingsModal.classList.remove('flex');
      openRecModal();
    });
  }

  // FEATURE: Google Drive Backup & Sync
  const gdriveBackupBtn = document.getElementById('gdrive-backup-btn');
  if (gdriveBackupBtn) {
    gdriveBackupBtn.addEventListener('click', () => {
      backupToGoogleDrive();
    });
  }

  const gdriveRestoreBtn = document.getElementById('gdrive-restore-btn');
  if (gdriveRestoreBtn) {
    gdriveRestoreBtn.addEventListener('click', () => {
      restoreFromGoogleDrive();
    });
  }

  const gdriveHistoryBtn = document.getElementById('gdrive-history-btn');
  const gdriveRevisionsPanel = document.getElementById('gdrive-revisions-panel');
  if (gdriveHistoryBtn && gdriveRevisionsPanel) {
    gdriveHistoryBtn.addEventListener('click', () => {
      if (gdriveRevisionsPanel.classList.contains('hidden')) {
        gdriveRevisionsPanel.classList.remove('hidden');
        loadGoogleDriveRevisions();
      } else {
        gdriveRevisionsPanel.classList.add('hidden');
      }
    });
  }

  const gdriveRevisionsCloseBtn = document.getElementById('gdrive-revisions-close-btn');
  if (gdriveRevisionsCloseBtn && gdriveRevisionsPanel) {
    gdriveRevisionsCloseBtn.addEventListener('click', () => {
      gdriveRevisionsPanel.classList.add('hidden');
    });
  }

  const restoreSafetySnapshotBtn = document.getElementById('restore-safety-snapshot-btn');
  if (restoreSafetySnapshotBtn) {
    restoreSafetySnapshotBtn.addEventListener('click', () => {
      restoreSafetySnapshot();
    });
  }

  const gdriveDisconnectBtn = document.getElementById('gdrive-disconnect-btn');
  if (gdriveDisconnectBtn) {
    gdriveDisconnectBtn.addEventListener('click', () => {
      disconnectGoogleDrive();
    });
  }

  const gdriveToggleConfigBtn = document.getElementById('gdrive-toggle-config-btn');
  const gdriveConfigPanel = document.getElementById('gdrive-config-panel');
  if (gdriveToggleConfigBtn && gdriveConfigPanel) {
    gdriveToggleConfigBtn.addEventListener('click', () => {
      gdriveConfigPanel.classList.toggle('hidden');
    });
  }

  const gdriveSaveClientIdBtn = document.getElementById('gdrive-save-client-id-btn');
  const gdriveClientIdInput = document.getElementById('gdrive-client-id-input');
  if (gdriveSaveClientIdBtn && gdriveClientIdInput) {
    gdriveSaveClientIdBtn.addEventListener('click', () => {
      const val = gdriveClientIdInput.value.trim();
      localStorage.setItem(GDRIVE_CLIENT_ID_KEY, val);
      gdriveAccessToken = null;
      gdriveTokenExpiresAt = 0;
      updateGoogleDriveStatusUI();
      const dict = I18N[state.lang] || I18N.en;
      showToast(dict.gdriveSavedClientId, { variant: 'success' });
    });
  }

  // FEATURE: Copy AI Financial Advisor Prompt
  document.getElementById('copy-ai-prompt-btn').addEventListener('click', () => {
    copyAIPrompt();
  });

  // FEATURE: Export JSON Backup
  document.getElementById('export-json-btn').addEventListener('click', () => {
    exportJSON();
  });

  // FEATURE: Export CSV Spreadsheet
  document.getElementById('export-csv-btn').addEventListener('click', () => {
    exportCSV();
  });

  // FEATURE: Import JSON Backup
  const importInput = document.getElementById('import-json-input');
  document.getElementById('import-json-btn').addEventListener('click', () => {
    importInput.click();
  });
  importInput.addEventListener('change', (e) => {
    importJSON(e);
  });

  // Banner Clear Demo Data Button
  const bannerClearBtn = document.getElementById('banner-clear-btn');
  if (bannerClearBtn) {
    bannerClearBtn.addEventListener('click', () => {
      state.transactions = [];
      state.recurring = [];
      state.isDemo = false;
      localStorage.setItem('pocketflow_is_demo', 'false');
      cancelEditRecurring();
      persistData();
      renderRecurringList();
      checkDueRecurring();
      updateDemoBanner();
    });
  }

  // Clear all data (Start fresh)
  document.getElementById('clear-all-data-btn').addEventListener('click', async () => {
    const dict = I18N[state.lang] || I18N.en;
    if (await showConfirmDialog({ title: dict.clearDataTitle, message: dict.clearConfirm, confirmLabel: dict.clearDataBtn, danger: true })) {
      saveSafetySnapshot('clear_all');
      state.transactions = [];
      state.recurring = [];
      state.isDemo = false;
      localStorage.setItem('pocketflow_is_demo', 'false');
      cancelEditRecurring();
      persistData();
      renderRecurringList();
      checkDueRecurring();
      updateDemoBanner();
      updateSafetySnapshotUI();
      closeSettingsModal();
    }
  });

  // Reload demo data
  document.getElementById('reload-demo-btn').addEventListener('click', async () => {
    const dict = I18N[state.lang] || I18N.en;
    const hasRealData = !state.isDemo && (state.transactions.length > 0 || state.recurring.length > 0);
    if (hasRealData) {
      const confirmed = await showConfirmDialog({
        title: dict.reloadDemoBtn,
        message: dict.reloadDemoConfirm(state.transactions.length, state.recurring.length),
        confirmLabel: dict.reloadDemoConfirmBtn,
        danger: true
      });
      if (!confirmed) return;
    }
    saveSafetySnapshot('reload_demo');
    state.transactions = [...DEMO_TRANSACTIONS];
    state.recurring = [...DEMO_RECURRING];
    state.isDemo = true;
    localStorage.setItem('pocketflow_is_demo', 'true');
    cancelEditRecurring();
    persistData();
    renderRecurringList();
    checkDueRecurring();
    updateDemoBanner();
    updateSafetySnapshotUI();
    closeSettingsModal();
  });

  // Add / Edit Recurring Rule Form
  document.getElementById('recurring-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = I18N[state.lang] || I18N.en;
    const editId = document.getElementById('rec-edit-id').value;
    const title = document.getElementById('rec-title').value.trim();
    const currency = document.getElementById('rec-currency').value || 'USD';
    const rawAmount = parseFloat(document.getElementById('rec-amount').value);
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
      showToast(dict.amountMustBePositive, { variant: 'error' });
      return;
    }
    const amount = parseFloat(rawAmount.toFixed(2));
    const type = document.getElementById('rec-type').value;
    const category = document.getElementById('rec-category').value;
    const freq = document.getElementById('rec-freq').value;
    const rawDay = freq === 'weekly'
      ? parseInt(document.getElementById('rec-weekday').value, 10)
      : parseInt(document.getElementById('rec-day').value, 10);
    const maxDay = freq === 'weekly' ? 7 : 31;
    const day = Number.isFinite(rawDay) ? Math.min(Math.max(rawDay, 1), maxDay) : 1;

    if (editId) {
      const idx = state.recurring.findIndex(r => r.id === editId);
      if (idx !== -1) {
        const existingRule = state.recurring[idx];
        const updatedRule = {
          ...existingRule,
          currency,
          amount,
          type,
          category,
          freq,
          day
        };
        applyEditedTitle(updatedRule, existingRule, title);
        state.recurring[idx] = updatedRule;
      }
    } else {
      const newRule = {
        id: generateId('rec'),
        title,
        currency,
        amount,
        type,
        category,
        freq,
        day
      };
      if (state.lang === 'zh-TW' && title) {
        newRule.title_tw = title;
      }
      state.recurring.push(newRule);
    }

    cancelEditRecurring();
    persistData();
    renderRecurringList();
    checkDueRecurring();
  });

  // Batch apply recurring
  document.getElementById('apply-recurring-btn').addEventListener('click', () => {
    applyAllDueRecurring();
  });
}

function updateChartTabs() {
  const expBtn = document.getElementById('chart-tab-expense');
  const incBtn = document.getElementById('chart-tab-income');

  if (state.chartType === 'expense') {
    expBtn.className = 'px-2.5 py-1 rounded-lg font-bold bg-white dark:bg-slate-700 text-rose-500 shadow-sm transition';
    incBtn.className = 'px-2.5 py-1 rounded-lg font-medium text-slate-500 dark:text-slate-400 transition';
  } else {
    incBtn.className = 'px-2.5 py-1 rounded-lg font-bold bg-white dark:bg-slate-700 text-emerald-500 shadow-sm transition';
    expBtn.className = 'px-2.5 py-1 rounded-lg font-medium text-slate-500 dark:text-slate-400 transition';
  }
}

function setModalType(type) {
  state.modalType = type;
  const expBtn = document.getElementById('type-expense-btn');
  const incBtn = document.getElementById('type-income-btn');
  const amtInput = document.getElementById('input-amount');
  const submitBtn = document.getElementById('modal-submit-btn');
  const dict = I18N[state?.lang || 'en'] || I18N.en;
  const isEditingTx = Boolean(document.getElementById('edit-id')?.value);

  if (type === 'expense') {
    if (expBtn) expBtn.className = 'px-4 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-700 text-rose-500 shadow-sm transition';
    if (incBtn) incBtn.className = 'px-4 py-1.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 transition';
    if (amtInput) {
      amtInput.classList.remove('border-emerald-500', 'border-indigo-500');
      amtInput.classList.add('border-rose-500');
    }
    if (submitBtn) {
      submitBtn.className = 'w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-600/25 hover:opacity-95 active:scale-98 transition flex items-center justify-center gap-2';
      submitBtn.textContent = isEditingTx ? (dict.updateExpense || dict.updateTransaction) : (dict.saveExpense || dict.saveTransaction);
    }
  } else {
    if (incBtn) incBtn.className = 'px-4 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-700 text-emerald-500 shadow-sm transition';
    if (expBtn) expBtn.className = 'px-4 py-1.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 transition';
    if (amtInput) {
      amtInput.classList.remove('border-rose-500', 'border-indigo-500');
      amtInput.classList.add('border-emerald-500');
    }
    if (submitBtn) {
      submitBtn.className = 'w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/25 hover:opacity-95 active:scale-98 transition flex items-center justify-center gap-2';
      submitBtn.textContent = isEditingTx ? (dict.updateIncome || dict.updateTransaction) : (dict.saveIncome || dict.saveTransaction);
    }
  }

  updateKeypadEqualBtn();
  renderCategoryPicker();
}

function setModalRecurring(isRecurring) {
  state.modalIsRecurring = Boolean(isRecurring);
  const noBtn = document.getElementById('modal-rec-no-btn');
  const yesBtn = document.getElementById('modal-rec-yes-btn');
  const fields = document.getElementById('modal-recurring-fields');

  if (state.modalIsRecurring) {
    if (noBtn) {
      noBtn.className = 'px-3 py-1 rounded-lg text-xs font-medium text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition';
    }
    if (yesBtn) {
      yesBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm transition';
    }
    if (fields) {
      fields.classList.remove('hidden');
    }
  } else {
    if (noBtn) {
      noBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm transition';
    }
    if (yesBtn) {
      yesBtn.className = 'px-3 py-1 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition';
    }
    if (fields) {
      fields.classList.add('hidden');
    }
  }
}

function renderCategoryPicker() {
  const container = document.getElementById('category-grid');
  if (!container) return;
  const list = getCategoriesForType(state.modalType);
  const dict = I18N[state.lang] || I18N.en;

  if (!list.some(c => c.id === state.selectedCategory)) {
    state.selectedCategory = list[0].id;
  }

  const categoryButtonsHtml = list.map(cat => {
    const isSelected = cat.id === state.selectedCategory;
    const catName = getCategoryName(cat);
    return `
      <button type="button" class="category-btn flex flex-col items-center justify-center p-1.5 sm:p-2 min-h-[66px] sm:min-h-[72px] rounded-xl sm:rounded-2xl border transition cursor-pointer ${
        isSelected 
          ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-sm ring-2 ring-indigo-500/20' 
          : 'border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
      }" data-cat="${escapeHtml(cat.id)}">
        <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base sm:text-lg mb-1 shrink-0" style="background:${escapeHtml(cat.bg)}">${escapeHtml(cat.icon)}</span>
        <span class="text-[10px] sm:text-[11px] font-medium text-slate-700 dark:text-slate-200 text-center leading-tight break-words line-clamp-2 max-w-full px-0.5">${escapeHtml(catName)}</span>
      </button>
    `;
  }).join('');

  const addCustomTileHtml = `
    <button type="button" class="custom-cat-add-tile pf-dashed-btn flex flex-col items-center justify-center p-1.5 sm:p-2 min-h-[66px] sm:min-h-[72px] rounded-xl sm:rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-50 dark:hover:bg-indigo-900/60 transition cursor-pointer">
      <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-base sm:text-lg mb-1 shrink-0 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 font-bold">+</span>
      <span class="text-[10px] sm:text-[11px] font-bold text-indigo-600 dark:text-indigo-400 text-center leading-tight break-words line-clamp-2 max-w-full px-0.5">${escapeHtml(dict.customCatAddTile)}</span>
    </button>
  `;

  container.innerHTML = categoryButtonsHtml + addCustomTileHtml;

  if (typeof container.querySelectorAll === 'function') {
    container.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectCategory(btn.getAttribute('data-cat'));
      });
    });

    const addTile = container.querySelector && container.querySelector('.custom-cat-add-tile');
    if (addTile) {
      addTile.addEventListener('click', () => {
        openCustomCategoryModal(state.modalType, { selectIntoAddModal: true });
      });
    }
  }
}

function selectCategory(catId) {
  state.selectedCategory = catId;
  renderCategoryPicker();
}

// ================= CUSTOM CATEGORIES CONTROLLER =================
function updateCustomCatSettingsCount() {
  const countEl = document.getElementById('settings-custom-cat-count');
  if (!countEl) return;
  const total = (state.customCategories.expense?.length || 0) + (state.customCategories.income?.length || 0);
  countEl.textContent = String(total);
}

function updateCustomCatPreview() {
  const previewEl = document.getElementById('custom-cat-preview-icon');
  if (!previewEl) return;
  previewEl.textContent = state.customCatSelectedIcon || '🏷️';
  if (previewEl.style) {
    previewEl.style.background = hexToRgba(state.customCatSelectedColor || '#4EB896', 0.15);
  }
}

function highlightCustomCatEmojiSelection() {
  const picker = document.getElementById('custom-cat-emoji-picker');
  if (!picker || typeof picker.querySelectorAll !== 'function') return;
  picker.querySelectorAll('.custom-emoji-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-emoji') === state.customCatSelectedIcon;
    btn.className = isActive
      ? 'custom-emoji-btn w-9 h-9 rounded-xl flex items-center justify-center text-base border border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20 transition cursor-pointer'
      : 'custom-emoji-btn w-9 h-9 rounded-xl flex items-center justify-center text-base border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer';
  });
}

function renderCustomCatPickers() {
  const emojiPicker = document.getElementById('custom-cat-emoji-picker');
  if (emojiPicker) {
    emojiPicker.innerHTML = CUSTOM_CATEGORY_EMOJIS.map(emoji => {
      const isActive = emoji === state.customCatSelectedIcon;
      return `
        <button type="button" data-emoji="${escapeHtml(emoji)}" class="custom-emoji-btn w-9 h-9 rounded-xl flex items-center justify-center text-base border transition cursor-pointer ${
          isActive
            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20'
            : 'border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
        }">${escapeHtml(emoji)}</button>
      `;
    }).join('');
    if (typeof emojiPicker.querySelectorAll === 'function') {
      emojiPicker.querySelectorAll('.custom-emoji-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const emoji = btn.getAttribute('data-emoji') || '🏷️';
          state.customCatSelectedIcon = emoji;
          const iconInput = document.getElementById('custom-cat-icon-input');
          if (iconInput) iconInput.value = emoji;
          updateCustomCatPreview();
          highlightCustomCatEmojiSelection();
        });
      });
    }
  }

  const colorPicker = document.getElementById('custom-cat-color-picker');
  if (colorPicker) {
    colorPicker.innerHTML = CUSTOM_CATEGORY_COLORS.map(hex => {
      const isActive = hex.toLowerCase() === (state.customCatSelectedColor || '').toLowerCase();
      return `
        <button type="button" data-color="${escapeHtml(hex)}" aria-label="${escapeHtml(hex)}"
                class="custom-color-btn pf-color-swatch ${isActive ? 'is-active' : ''}"
                style="background-color: ${escapeHtml(hex)}"></button>
      `;
    }).join('');
    if (typeof colorPicker.querySelectorAll === 'function') {
      colorPicker.querySelectorAll('.custom-color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const hex = btn.getAttribute('data-color') || '#4EB896';
          state.customCatSelectedColor = hex;
          updateCustomCatPreview();
          renderCustomCatPickers();
        });
      });
    }
  }

  updateCustomCatPreview();
}

function setCustomCatModalType(type) {
  state.customCatModalType = type === 'income' ? 'income' : 'expense';
  cancelEditCustomCategory();
  renderCustomCategoriesUI();
}

function cancelEditCustomCategory() {
  const dict = I18N[state.lang] || I18N.en;
  const editIdEl = document.getElementById('custom-cat-edit-id');
  if (editIdEl) editIdEl.value = '';
  const nameEl = document.getElementById('custom-cat-name');
  if (nameEl) nameEl.value = '';
  state.customCatSelectedIcon = '🏷️';
  state.customCatSelectedColor = state.customCatModalType === 'income' ? '#4EB896' : '#F47B89';
  const iconInput = document.getElementById('custom-cat-icon-input');
  if (iconInput) iconInput.value = state.customCatSelectedIcon;

  const headingEl = document.getElementById('custom-cat-form-heading');
  if (headingEl) headingEl.textContent = dict.customCatFormNew;
  const submitEl = document.getElementById('custom-cat-submit-btn');
  if (submitEl) submitEl.textContent = dict.customCatSubmitAdd;
  const cancelBtn = document.getElementById('custom-cat-cancel-edit-btn');
  if (cancelBtn) cancelBtn.classList.add('hidden');

  renderCustomCatPickers();
}

function startEditCustomCategory(type, id) {
  const list = state.customCategories[type] || [];
  const cat = list.find(c => c.id === id);
  if (!cat) return;
  const dict = I18N[state.lang] || I18N.en;

  const editIdEl = document.getElementById('custom-cat-edit-id');
  if (editIdEl) editIdEl.value = cat.id;
  const nameEl = document.getElementById('custom-cat-name');
  if (nameEl) nameEl.value = cat.name;
  state.customCatSelectedIcon = cat.icon || '🏷️';
  state.customCatSelectedColor = cat.color || '#4EB896';
  const iconInput = document.getElementById('custom-cat-icon-input');
  if (iconInput) iconInput.value = state.customCatSelectedIcon;

  const headingEl = document.getElementById('custom-cat-form-heading');
  if (headingEl) headingEl.textContent = dict.customCatFormEdit;
  const submitEl = document.getElementById('custom-cat-submit-btn');
  if (submitEl) submitEl.textContent = dict.customCatSubmitUpdate;
  const cancelBtn = document.getElementById('custom-cat-cancel-edit-btn');
  if (cancelBtn) cancelBtn.classList.remove('hidden');

  renderCustomCatPickers();
  const bodyEl = document.getElementById('custom-cat-modal-body');
  if (bodyEl) bodyEl.scrollTop = 0;
  if (nameEl && typeof nameEl.focus === 'function') nameEl.focus();
}

function getCustomCategoryUsageCount(type, catId) {
  const txCount = state.transactions.filter(t => t.type === type && t.category === catId).length;
  const recCount = state.recurring.filter(r => r.type === type && r.category === catId).length;
  return txCount + recCount;
}

async function handleDeleteCustomCategory(type, id) {
  const list = state.customCategories[type] || [];
  const idx = list.findIndex(c => c.id === id);
  if (idx === -1) return;
  const targetCat = list[idx];
  const dict = I18N[state.lang] || I18N.en;
  const fallbackId = type === 'income' ? 'other_inc' : 'other_exp';
  const fallbackName = getCategoryMeta(type, fallbackId).name;
  const usageCount = getCustomCategoryUsageCount(type, id);

  if (usageCount > 0) {
    const confirmed = await showConfirmDialog({
      title: dict.customCatDeleteTitle,
      message: dict.customCatDeleteConfirm(targetCat.name, usageCount, fallbackName),
      confirmLabel: dict.deleteTxBtn,
      danger: true
    });
    if (!confirmed) return;
  }

  const affectedTxIds = [];
  const affectedRecIds = [];
  state.transactions.forEach(t => {
    if (t.type === type && t.category === id) {
      affectedTxIds.push(t.id);
      t.category = fallbackId;
    }
  });
  state.recurring.forEach(r => {
    if (r.type === type && r.category === id) {
      affectedRecIds.push(r.id);
      r.category = fallbackId;
    }
  });

  if (document.getElementById('custom-cat-edit-id')?.value === id) {
    cancelEditCustomCategory();
  }
  state.customCategories[type] = list.filter(c => c.id !== id);
  if (state.selectedCategory === id) {
    state.selectedCategory = fallbackId;
  }

  persistData();
  renderCategoryPicker();
  updateRecCategoryOptions();
  renderRecurringList();
  updateCustomCatSettingsCount();
  renderCustomCategoriesUI();

  showToast(dict.customCatDeletedToast(targetCat.name), {
    actionLabel: dict.undoBtn,
    duration: 5000,
    onAction: () => {
      if (!state.customCategories[type].some(c => c.id === targetCat.id)) {
        const insertAt = Math.min(idx, state.customCategories[type].length);
        state.customCategories[type].splice(insertAt, 0, targetCat);
        const txSet = new Set(affectedTxIds);
        const recSet = new Set(affectedRecIds);
        state.transactions.forEach(t => {
          if (txSet.has(t.id)) t.category = targetCat.id;
        });
        state.recurring.forEach(r => {
          if (recSet.has(r.id)) r.category = targetCat.id;
        });
        persistData();
        renderCategoryPicker();
        updateRecCategoryOptions();
        renderRecurringList();
        updateCustomCatSettingsCount();
        renderCustomCategoriesUI();
        showToast((I18N[state.lang] || I18N.en).restoredToast, { variant: 'success', duration: 2000 });
      }
    }
  });
}

function handleCustomCategorySubmit(e) {
  e.preventDefault();
  const dict = I18N[state.lang] || I18N.en;
  const type = state.customCatModalType === 'income' ? 'income' : 'expense';
  const editId = (document.getElementById('custom-cat-edit-id')?.value || '').trim();
  const nameInput = document.getElementById('custom-cat-name');
  const iconInput = document.getElementById('custom-cat-icon-input');
  const name = (nameInput?.value || '').trim().slice(0, 24);
  const icon = (iconInput?.value || state.customCatSelectedIcon || '🏷️').trim().slice(0, 8) || '🏷️';
  const color = /^#[0-9a-fA-F]{6}$/.test(state.customCatSelectedColor || '') ? state.customCatSelectedColor : '#4EB896';

  if (!name) {
    showToast(dict.customCatNameRequired, { variant: 'error' });
    if (nameInput && typeof nameInput.focus === 'function') nameInput.focus();
    return;
  }

  const lowerName = name.toLowerCase();
  const allCats = getCategoriesForType(type);
  const duplicate = allCats.some(c => {
    if (editId && c.id === editId) return false;
    if (typeof c.name === 'object') {
      return (c.name.en || '').toLowerCase() === lowerName || (c.name['zh-TW'] || '').toLowerCase() === lowerName;
    }
    return String(c.name || '').toLowerCase() === lowerName;
  });
  if (duplicate) {
    showToast(dict.customCatDuplicateName, { variant: 'error' });
    return;
  }

  let createdId = null;
  if (editId) {
    const idx = state.customCategories[type].findIndex(c => c.id === editId);
    if (idx !== -1) {
      state.customCategories[type][idx] = {
        ...state.customCategories[type][idx],
        name,
        icon,
        color,
        bg: hexToRgba(color, 0.15)
      };
    }
    showToast(dict.customCatUpdatedToast(name), { variant: 'success' });
  } else {
    createdId = generateId('custom_cat');
    state.customCategories[type].push({
      id: createdId,
      name,
      icon,
      color,
      bg: hexToRgba(color, 0.15),
      isCustom: true,
      type
    });
    showToast(dict.customCatAddedToast(name), { variant: 'success' });
  }

  persistData();
  updateCustomCatSettingsCount();
  updateRecCategoryOptions();
  renderRecurringList();

  if (createdId && state.customCatReturnToAddModal && type === state.modalType) {
    state.selectedCategory = createdId;
    renderCategoryPicker();
    cancelEditCustomCategory();
    closeCustomCategoryModal();
    return;
  }

  renderCategoryPicker();
  cancelEditCustomCategory();
  renderCustomCategoriesUI();
}

function renderCustomCategoriesUI() {
  const dict = I18N[state.lang] || I18N.en;
  const type = state.customCatModalType === 'income' ? 'income' : 'expense';
  const expTab = document.getElementById('custom-cat-tab-expense');
  const incTab = document.getElementById('custom-cat-tab-income');

  if (expTab && incTab) {
    if (type === 'expense') {
      expTab.className = 'px-3.5 py-1 rounded-xl text-xs font-bold bg-white dark:bg-slate-700 text-rose-500 shadow-sm transition cursor-pointer';
      incTab.className = 'px-3.5 py-1 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 transition cursor-pointer';
    } else {
      incTab.className = 'px-3.5 py-1 rounded-xl text-xs font-bold bg-white dark:bg-slate-700 text-emerald-500 shadow-sm transition cursor-pointer';
      expTab.className = 'px-3.5 py-1 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 transition cursor-pointer';
    }
  }

  const isEditing = Boolean(document.getElementById('custom-cat-edit-id')?.value);
  const headingEl = document.getElementById('custom-cat-form-heading');
  if (headingEl) headingEl.textContent = isEditing ? dict.customCatFormEdit : dict.customCatFormNew;
  const submitEl = document.getElementById('custom-cat-submit-btn');
  if (submitEl) submitEl.textContent = isEditing ? dict.customCatSubmitUpdate : dict.customCatSubmitAdd;

  renderCustomCatPickers();

  const list = state.customCategories[type] || [];
  const countLabel = document.getElementById('custom-cat-count-label');
  if (countLabel) countLabel.textContent = dict.customCatCount(list.length);

  const listEl = document.getElementById('custom-categories-list');
  if (!listEl) return;

  if (list.length === 0) {
    listEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">${escapeHtml(dict.customCatEmpty)}</p>`;
    return;
  }

  listEl.innerHTML = list.map(cat => {
    const usageCount = getCustomCategoryUsageCount(type, cat.id);
    const usageText = usageCount > 0 ? dict.customCatUsedCount(usageCount) : dict.customCatUnused;
    const safeId = escapeHtml(cat.id);
    return `
      <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-700 transition">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <span class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0" style="background:${escapeHtml(cat.bg)}">${escapeHtml(cat.icon)}</span>
          <div class="min-w-0">
            <div class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(cat.name)}</div>
            <div class="text-[10px] text-slate-400 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full shrink-0" style="background-color:${escapeHtml(cat.color)}"></span>
              <span>${escapeHtml(usageText)}</span>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" class="edit-custom-cat-btn p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-700 transition cursor-pointer"
                  data-id="${safeId}" title="${escapeHtml(dict.editTxBtn)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>
          <button type="button" class="delete-custom-cat-btn p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-slate-700 transition cursor-pointer"
                  data-id="${safeId}" title="${escapeHtml(dict.deleteTxBtn)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (typeof listEl.querySelectorAll === 'function') {
    listEl.querySelectorAll('.edit-custom-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        startEditCustomCategory(type, btn.getAttribute('data-id'));
      });
    });
    listEl.querySelectorAll('.delete-custom-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        handleDeleteCustomCategory(type, btn.getAttribute('data-id'));
      });
    });
  }
}

function openCustomCategoryModal(initialType = 'expense', { selectIntoAddModal = false } = {}) {
  const modal = document.getElementById('custom-category-modal');
  if (!modal) return;
  state.customCatModalType = initialType === 'income' ? 'income' : 'expense';
  state.customCatReturnToAddModal = Boolean(selectIntoAddModal);
  cancelEditCustomCategory();
  renderCustomCategoriesUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  const bodyEl = document.getElementById('custom-cat-modal-body');
  if (bodyEl) bodyEl.scrollTop = 0;
  const nameInput = document.getElementById('custom-cat-name');
  if (nameInput && typeof nameInput.focus === 'function') {
    setTimeout(() => nameInput.focus(), 60);
  }
}

function closeCustomCategoryModal() {
  const modal = document.getElementById('custom-category-modal');
  if (!modal) return;
  cancelEditCustomCategory();
  state.customCatReturnToAddModal = false;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function getDueRecurringOccurrences(
  year = state.currentDate.getFullYear(),
  month = state.currentDate.getMonth() + 1,
  referenceDate = new Date(),
  recurringList = state.recurring,
  transactionsList = state.transactions
) {
  const monthStr = `${year}-${String(month).padStart(2, '0')}`;
  const daysInMonth = new Date(year, month, 0).getDate();
  const refStr = getLocalDateString(referenceDate);
  const due = [];

  recurringList.forEach(rule => {
    const ruleTxs = transactionsList.filter(
      tx => tx.recurringId === rule.id && typeof tx.date === 'string' && tx.date.startsWith(monthStr)
    );

    if (rule.freq === 'weekly') {
      const existingDates = new Set(ruleTxs.map(tx => tx.date));
      const targetJsDay = (parseInt(rule.day, 10) || 1) % 7; // 1..6 -> Mon..Sat, 7 -> 0 (Sun)
      for (let d = 1; d <= daysInMonth; d++) {
        const dt = new Date(year, month - 1, d);
        if (dt.getDay() !== targetJsDay) continue;
        const dateStr = `${monthStr}-${String(d).padStart(2, '0')}`;
        if (dateStr > refStr) continue;
        if (rule.startDate && dateStr < rule.startDate) continue;
        if (!existingDates.has(dateStr)) {
          due.push({ rule, date: dateStr });
        }
      }
    } else if (ruleTxs.length === 0) {
      const clampedDay = Math.min(Math.max(parseInt(rule.day, 10) || 1, 1), daysInMonth);
      const dateStr = `${monthStr}-${String(clampedDay).padStart(2, '0')}`;
      due.push({ rule, date: dateStr });
    }
  });

  return due;
}

function getDueRecurringItems() {
  return getDueRecurringOccurrences();
}

function checkDueRecurring() {
  const dueOccurrences = getDueRecurringOccurrences();
  const alertBar = document.getElementById('recurring-alert-bar');
  const alertText = document.getElementById('recurring-alert-text');
  const dict = I18N[state.lang] || I18N.en;

  if (!alertBar || !alertText) return;

  if (dueOccurrences.length > 0) {
    alertBar.classList.remove('hidden');
    const counts = new Map();
    dueOccurrences.forEach(({ rule }) => {
      const title = getItemTitle(rule);
      counts.set(title, (counts.get(title) || 0) + 1);
    });
    const itemsSummary = Array.from(counts.entries())
      .map(([title, count]) => (count > 1 ? `${title} ×${count}` : title))
      .join(state.lang === 'en' ? ', ' : '、');
    alertText.textContent = dict.recurringAlertText(dueOccurrences.length, itemsSummary);
  } else {
    alertBar.classList.add('hidden');
  }
}

function applyAllDueRecurring() {
  const dueOccurrences = getDueRecurringOccurrences();
  const baseTs = Date.now();

  dueOccurrences.forEach(({ rule, date }, idx) => {
    const ruleCurr = rule.currency || 'USD';
    const txObj = {
      id: generateId('tx_rec'),
      recurringId: rule.id,
      title: rule.title,
      title_tw: rule.title_tw,
      currency: ruleCurr,
      amount: rule.amount,
      type: rule.type,
      category: rule.category || (rule.type === 'income' ? 'salary' : 'housing'),
      date,
      createdAt: baseTs + idx
    };
    if (ruleCurr !== state.currency) {
      txObj.fxRate = getExchangeRate(ruleCurr, state.currency);
      txObj.fxBase = state.currency;
    }
    state.transactions.unshift(txObj);
  });

  persistData();
  checkDueRecurring();
}

function setRecurringFormVisible(visible, { scrollIntoView = false } = {}) {
  const formEl = document.getElementById('recurring-form');
  const toggleBtn = document.getElementById('rec-toggle-form-btn');
  const dict = I18N[state.lang] || I18N.en;
  if (formEl) {
    if (visible) {
      formEl.classList.remove('hidden');
    } else {
      formEl.classList.add('hidden');
    }
  }
  if (toggleBtn) {
    toggleBtn.textContent = visible ? dict.recToggleHideBtn : dict.recToggleAddBtn;
  }
  if (visible && scrollIntoView) {
    const bodyEl = document.getElementById('rec-modal-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  }
}

function updateRecCategoryOptions(selectedCatId) {
  const recCatSelect = document.getElementById('rec-category');
  if (!recCatSelect) return;
  const type = document.getElementById('rec-type')?.value || 'expense';
  const list = getCategoriesForType(type);

  recCatSelect.innerHTML = list.map(c => {
    const name = getCategoryName(c);
    return `<option value="${escapeHtml(c.id)}">${escapeHtml(c.icon)} ${escapeHtml(name)}</option>`;
  }).join('');

  if (selectedCatId && list.some(c => c.id === selectedCatId)) {
    recCatSelect.value = selectedCatId;
  }
}

function startEditRecurring(id) {
  const rule = state.recurring.find(r => r.id === id);
  if (!rule) return;
  const dict = I18N[state.lang] || I18N.en;

  setRecurringFormVisible(true, { scrollIntoView: true });

  document.getElementById('rec-edit-id').value = rule.id;
  document.getElementById('rec-title').value = getItemTitle(rule);
  document.getElementById('rec-currency').value = rule.currency || 'USD';
  document.getElementById('rec-amount').value = rule.amount;
  document.getElementById('rec-type').value = rule.type;
  updateRecCategoryOptions(rule.category);
  const freq = rule.freq || 'monthly';
  document.getElementById('rec-freq').value = freq;
  if (freq === 'weekly') {
    const recWeekday = document.getElementById('rec-weekday');
    if (recWeekday) recWeekday.value = String(rule.day || 1);
  } else {
    document.getElementById('rec-day').value = rule.day || 1;
  }
  updateRecScheduleUI(freq);

  const recAddTitle = document.getElementById('rec-add-title');
  if (recAddTitle) recAddTitle.textContent = dict.editRecurringTitle;

  const recSubmitBtn = document.getElementById('rec-submit-btn');
  if (recSubmitBtn) recSubmitBtn.textContent = dict.updateRecurringBtn;

  const cancelBtn = document.getElementById('rec-cancel-edit-btn');
  if (cancelBtn) cancelBtn.classList.remove('hidden');

  document.getElementById('rec-title').focus();
}

function cancelEditRecurring({ keepOpen = false } = {}) {
  const dict = I18N[state.lang] || I18N.en;
  const editIdEl = document.getElementById('rec-edit-id');
  if (editIdEl) editIdEl.value = '';

  const recForm = document.getElementById('recurring-form');
  if (recForm && typeof recForm.reset === 'function') recForm.reset();

  updateRecCategoryOptions();
  updateRecScheduleUI('monthly');

  const recAddTitle = document.getElementById('rec-add-title');
  if (recAddTitle) recAddTitle.textContent = dict.addRecurringTitle;

  const recSubmitBtn = document.getElementById('rec-submit-btn');
  if (recSubmitBtn) recSubmitBtn.textContent = dict.addRecurringBtn;

  if (!keepOpen && state.recurring.length > 0) {
    setRecurringFormVisible(false);
  }
}

function renderRecurringList() {
  const listEl = document.getElementById('recurring-rules-list');
  const countBadge = document.getElementById('rec-list-count-badge');
  const dict = I18N[state.lang] || I18N.en;

  if (countBadge) {
    countBadge.textContent = dict.recListCount(state.recurring.length);
  }
  if (!listEl) return;

  if (state.recurring.length === 0) {
    listEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">${escapeHtml(dict.noRecurringRules)}</p>`;
    return;
  }

  listEl.innerHTML = state.recurring.map(rule => {
    const title = getItemTitle(rule);
    const cat = getCategoryMeta(rule.type, rule.category, title);
    const ruleSym = (CURRENCIES[rule.currency] && CURRENCIES[rule.currency].symbol) || '$';
    const subText = dict.recurringItemSub(rule.day, rule.type, rule.freq);
    const safeRuleId = escapeHtml(rule.id);
    const safeTitle = escapeHtml(title);
    const safeSubText = escapeHtml(subText);
    const safeCatName = escapeHtml(cat.name);

    return `
      <div class="group flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-700 transition">
        <div class="flex items-center gap-3 cursor-pointer flex-1" data-edit-rec="${safeRuleId}" title="${state.lang === 'en' ? 'Click to edit recurring item' : '點擊以編輯此定期收支'}">
          <span class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-sm" style="background:${escapeHtml(cat.bg)}">${escapeHtml(cat.icon)}</span>
          <div>
            <div class="text-xs font-bold text-slate-800 dark:text-slate-100">${safeTitle}</div>
            <div class="text-[10px] text-slate-400">${safeSubText} · ${safeCatName}</div>
          </div>
        </div>
        <div class="flex items-center gap-1 sm:gap-2">
          <div class="text-xs font-extrabold mr-1 ${rule.type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}">
            ${rule.type === 'expense' ? '-' : '+'}${escapeHtml(ruleSym)} ${escapeHtml(formatMoney(rule.amount, rule.currency))}
          </div>
          <!-- Edit recurring button -->
          <button class="edit-rec-btn p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-700 transition"
                  data-id="${safeRuleId}" title="${escapeHtml(dict.editTxBtn)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>
          <!-- Delete recurring button -->
          <button class="delete-rec-btn p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-slate-700 transition"
                  data-id="${safeRuleId}" title="${escapeHtml(dict.deleteTxBtn)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-edit-rec]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-edit-rec');
      startEditRecurring(id);
    });
  });

  listEl.querySelectorAll('.edit-rec-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      startEditRecurring(id);
    });
  });

  listEl.querySelectorAll('.delete-rec-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const idx = state.recurring.findIndex(r => r.id === id);
      if (idx === -1) return;
      const removedRule = state.recurring[idx];
      if (document.getElementById('rec-edit-id')?.value === id) {
        cancelEditRecurring();
      }
      state.recurring = state.recurring.filter(r => r.id !== id);
      persistData();
      renderRecurringList();
      checkDueRecurring();

      const curDict = I18N[state.lang] || I18N.en;
      const label = getItemTitle(removedRule) || getCategoryMeta(removedRule.type, removedRule.category).name;
      showToast(curDict.deletedRecToast(label), {
        actionLabel: curDict.undoBtn,
        duration: 5000,
        onAction: () => {
          if (!state.recurring.some(r => r.id === removedRule.id)) {
            const insertAt = Math.min(idx, state.recurring.length);
            state.recurring.splice(insertAt, 0, removedRule);
            persistData();
            renderRecurringList();
            checkDueRecurring();
            showToast((I18N[state.lang] || I18N.en).restoredToast, { variant: 'success', duration: 2000 });
          }
        }
      });
    });
  });
}

function render() {
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  const monthStr = `${year}-${String(month).padStart(2, '0')}`;
  const dict = I18N[state.lang] || I18N.en;

  // Month Navigator text
  updateMonthLabel();

  const monthTxs = state.transactions.filter(t => t.date.startsWith(monthStr));

  let income = 0;
  let expense = 0;

  monthTxs.forEach(t => {
    const baseAmt = convertTxToBase(t);
    if (t.type === 'income') income += baseAmt;
    if (t.type === 'expense') expense += baseAmt;
  });

  const net = income - expense;

  document.getElementById('total-income').textContent = formatMoney(income, state.currency);
  document.getElementById('total-expense').textContent = formatMoney(expense, state.currency);
  document.getElementById('net-balance').textContent = formatMoney(net, state.currency);

  const balanceBadge = document.getElementById('balance-badge');
  if (net >= 0) {
    balanceBadge.textContent = dict.balanceHealthy;
    balanceBadge.className = 'px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold backdrop-blur-sm';
  } else {
    balanceBadge.textContent = dict.balanceDeficit;
    balanceBadge.className = 'px-2.5 py-0.5 rounded-full bg-rose-500/25 text-rose-200 border border-rose-400/30 text-[11px] font-bold backdrop-blur-sm';
  }

  const sym = getCurrencySymbol();
  const rate = income > 0 ? Math.round((net / income) * 100) : 0;
  document.getElementById('savings-rate-label').textContent = dict.savingsRateLabel(rate, sym, formatMoney(net, state.currency));

  updateCurrencySymbols();
  renderChart();
  renderTransactions();
}

// Helper to calculate SVG donut arc coordinates
function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = angleInDegrees * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function describeDonutArc(cx, cy, r_in, r_out, startAngle, endAngle) {
  if (endAngle <= startAngle) return '';
  const p1 = polarToCartesian(cx, cy, r_out, startAngle);
  const p2 = polarToCartesian(cx, cy, r_out, endAngle);
  const p3 = polarToCartesian(cx, cy, r_in, endAngle);
  const p4 = polarToCartesian(cx, cy, r_in, startAngle);
  const largeArcFlag = (endAngle - startAngle) > 180 ? 1 : 0;

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${r_out} ${r_out} 0 ${largeArcFlag} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${r_in} ${r_in} 0 ${largeArcFlag} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    `Z`
  ].join(" ");
}

function renderChart() {
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  const monthStr = `${year}-${String(month).padStart(2, '0')}`;
  const dict = I18N[state.lang] || I18N.en;

  const monthTxs = state.transactions.filter(t => 
    t.date.startsWith(monthStr) && t.type === state.chartType
  );

  const catSums = {};
  let total = 0;

  monthTxs.forEach(t => {
    const baseAmt = convertTxToBase(t);
    catSums[t.category] = (catSums[t.category] || 0) + baseAmt;
    total += baseAmt;
  });

  const svg = document.getElementById('donut-svg');
  const legend = document.getElementById('category-legend-list');
  const sym = getCurrencySymbol();

  document.getElementById('donut-center-sub').textContent = state.chartType === 'expense' ? dict.donutCenterExp : dict.donutCenterInc;
  document.getElementById('donut-center-val').textContent = `${sym} ${formatMoney(total, state.currency)}`;
  document.getElementById('donut-center-cat').textContent = dict.donutCenterAll;

  if (total === 0) {
    svg.innerHTML = `
      <circle cx="100" cy="100" r="70" fill="none" stroke="#e2e8f0" stroke-width="24" class="dark:stroke-slate-800"/>
    `;
    legend.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">${dict.donutNoData}</p>`;
    return;
  }

  const sortedCats = Object.entries(catSums).sort((a, b) => b[1] - a[1]);

  if (sortedCats.length === 1) {
    const meta = getCategoryMeta(state.chartType, sortedCats[0][0]);
    svg.innerHTML = `
      <path class="donut-slice" fill="${escapeHtml(meta.color)}"
            d="${describeDonutArc(100, 100, 58, 84, 0, 179.99)} ${describeDonutArc(100, 100, 58, 84, 180, 359.99)}"
            data-cat-name="${escapeHtml(meta.name)}" data-cat-amount="${escapeHtml(total)}" data-cat-pct="100">
      </path>
    `;
  } else {
    const gapDeg = 2.5;
    const totalGaps = gapDeg * sortedCats.length;
    const availableDeg = 360 - totalGaps;
    const minDeg = 6.0; // Guarantee minimum visual width for tiny slices (e.g. 1%)

    let degs = sortedCats.map(([catId, amt]) => Math.max((amt / total) * availableDeg, minDeg));
    const sumDegs = degs.reduce((a, b) => a + b, 0);
    degs = degs.map(d => (d / sumDegs) * availableDeg);

    let currentAngle = 0;
    svg.innerHTML = sortedCats.map(([catId, amount], idx) => {
      const meta = getCategoryMeta(state.chartType, catId);
      const sliceDeg = degs[idx];
      const startAngle = currentAngle;
      const endAngle = startAngle + sliceDeg;
      currentAngle = endAngle + gapDeg;
      const rawPct = (amount / total) * 100;
      const pctDisplay = rawPct < 1 && rawPct > 0 ? '< 1' : Math.round(rawPct);

      return `
        <path class="donut-slice" fill="${escapeHtml(meta.color)}"
              d="${describeDonutArc(100, 100, 58, 84, startAngle, endAngle)}"
              data-cat-name="${escapeHtml(meta.name)}" data-cat-amount="${escapeHtml(amount)}" data-cat-pct="${escapeHtml(pctDisplay)}">
        </path>
      `;
    }).join('');
  }

  bindDonutInspectEvents(svg.querySelectorAll('.donut-slice'), {
    pctSuffix: '%',
    tapEvent: 'touchstart',
    total,
    sym,
    dict
  });

  legend.innerHTML = sortedCats.map(([catId, amount]) => {
    const meta = getCategoryMeta(state.chartType, catId);
    const rawPct = (amount / total) * 100;
    const pctText = rawPct < 1 && rawPct > 0 ? '< 1%' : `${Math.round(rawPct)}%`;
    const safeCatName = escapeHtml(meta.name);
    return `
      <div class="legend-row flex items-center justify-between p-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
           data-cat-name="${safeCatName}" data-cat-amount="${escapeHtml(amount)}" data-cat-pct="${escapeHtml(pctText)}">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0" style="background:${escapeHtml(meta.bg)}">
            ${escapeHtml(meta.icon)}
          </span>
          <span class="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">${safeCatName}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0 pl-1 text-right">
          <span class="text-[10px] font-bold text-slate-400">${escapeHtml(pctText)}</span>
          <span class="text-xs font-bold text-slate-800 dark:text-slate-100">${escapeHtml(sym)} ${escapeHtml(formatMoney(amount, state.currency))}</span>
        </div>
      </div>
    `;
  }).join('');

  bindDonutInspectEvents(legend.querySelectorAll('.legend-row'), {
    pctSuffix: '',
    tapEvent: 'click',
    total,
    sym,
    dict
  });
}

function bindDonutInspectEvents(elements, { pctSuffix = '', tapEvent, total, sym, dict }) {
  const defaultSub = state.chartType === 'expense' ? dict.donutCenterExp : dict.donutCenterInc;
  const defaultVal = `${sym} ${formatMoney(total, state.currency)}`;

  const handleReset = () => {
    document.getElementById('donut-center-sub').textContent = defaultSub;
    document.getElementById('donut-center-val').textContent = defaultVal;
    document.getElementById('donut-center-cat').textContent = dict.donutCenterAll;
  };

  elements.forEach(el => {
    const handleInspect = () => {
      const name = el.getAttribute('data-cat-name');
      const amt = el.getAttribute('data-cat-amount');
      const pct = el.getAttribute('data-cat-pct');
      document.getElementById('donut-center-sub').textContent = `${pct}${pctSuffix} ${dict.donutCenterPct}`;
      document.getElementById('donut-center-val').textContent = `${sym} ${formatMoney(amt, state.currency)}`;
      document.getElementById('donut-center-cat').textContent = name;
    };

    el.addEventListener('mouseenter', handleInspect);
    el.addEventListener('mouseleave', handleReset);
    if (tapEvent) {
      el.addEventListener(tapEvent, handleInspect, tapEvent === 'touchstart' ? { passive: true } : undefined);
    }
  });
}

function renderTransactions() {
  const container = document.getElementById('transactions-container');
  const emptyState = document.getElementById('empty-state');
  const sym = getCurrencySymbol();
  const dict = I18N[state.lang] || I18N.en;

  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  const monthStr = `${year}-${String(month).padStart(2, '0')}`;

  let list = state.transactions.filter(t => t.date.startsWith(monthStr));

  if (state.currentFilter !== 'all') {
    list = list.filter(t => t.type === state.currentFilter);
  }

  if (state.searchQuery.trim() !== '') {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(t => {
      const title = getItemTitle(t).toLowerCase();
      const meta = getCategoryMeta(t.type, t.category, title);
      const catName = meta.name.toLowerCase();
      return title.includes(q) || catName.includes(q);
    });
  }

  if (list.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  list = sortTransactionsDesc(list);

  const groups = {};
  list.forEach(t => {
    if (!groups[t.date]) groups[t.date] = [];
    groups[t.date].push(t);
  });

  const todayStr = getLocalDateString(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = getLocalDateString(yesterday);

  container.innerHTML = Object.entries(groups).map(([dateStr, items]) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const isCurrentYear = y === new Date().getFullYear();

    let dateLabel = '';
    if (dateStr === todayStr) {
      dateLabel = state.lang === 'en'
        ? `${dict.today} · ${dict.shortMonths[m - 1]} ${d}`
        : `${dict.today} · ${m}月${d}日`;
    } else if (dateStr === yesterdayStr) {
      dateLabel = state.lang === 'en'
        ? `${dict.yesterday} · ${dict.shortMonths[m - 1]} ${d}`
        : `${dict.yesterday} · ${m}月${d}日`;
    } else {
      if (state.lang === 'en') {
        dateLabel = isCurrentYear
          ? `${dict.shortMonths[m - 1]} ${d}`
          : `${dict.shortMonths[m - 1]} ${d}, ${y}`;
      } else {
        dateLabel = isCurrentYear
          ? `${m}月${d}日`
          : `${y}年${m}月${d}日`;
      }
    }

    const dayTotalExpense = items.filter(i => i.type === 'expense').reduce((sum, i) => sum + convertTxToBase(i), 0);

    const itemsHtml = items.map(item => {
      const title = getItemTitle(item);
      const meta = getCategoryMeta(item.type, item.category, title);
      const isExpense = item.type === 'expense';
      const itemCurr = item.currency || state.currency;
      const itemSym = (CURRENCIES[itemCurr] && CURRENCIES[itemCurr].symbol) || sym;
      const isForeign = itemCurr !== state.currency;
      const convertedAmt = isForeign ? convertTxToBase(item) : Number(item.amount);
      const safeId = escapeHtml(item.id);
      const safeTitle = escapeHtml(title);
      const safeCatName = escapeHtml(meta.name);

      return `
        <div class="tx-item group flex items-center justify-between p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md shadow-sm transition cursor-pointer"
             data-id="${safeId}" title="${state.lang === 'en' ? 'Click to edit transaction' : '點擊以編輯此筆紀錄'}">
          <div class="flex items-center gap-3">
            <span class="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-sm" style="background:${escapeHtml(meta.bg)}">
              ${escapeHtml(meta.icon)}
            </span>
            <div>
              <div class="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                ${safeTitle || safeCatName}
                ${item.recurringId ? `<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-500 font-semibold dark:bg-indigo-950 dark:text-indigo-400">${escapeHtml(dict.recurringBadge)}</span>` : ''}
              </div>
              ${safeTitle ? `<div class="text-[10px] text-slate-400 font-medium">${safeCatName}</div>` : ''}
            </div>
          </div>

          <div class="flex items-center gap-1 sm:gap-2">
            <div class="text-right mr-1">
              <div class="text-sm font-extrabold ${isExpense ? 'text-rose-500' : 'text-emerald-500'}">
                ${isExpense ? '-' : '+'}${escapeHtml(itemSym)} ${escapeHtml(formatMoney(item.amount, itemCurr))}
              </div>
              ${isForeign ? `<div class="text-[10px] font-semibold text-slate-400">≈ ${escapeHtml(sym)} ${escapeHtml(formatMoney(convertedAmt, state.currency))}</div>` : ''}
            </div>

            <!-- Edit Button -->
            <button class="edit-tx-btn p-1.5 text-slate-400 hover:text-indigo-600 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 transition opacity-80 sm:opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                    data-id="${safeId}" title="${escapeHtml(dict.editTxBtn)}" aria-label="${escapeHtml(dict.editTxBtn)}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
            </button>

            <!-- Delete Button -->
            <button class="delete-tx-btn p-1.5 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-rose-50 dark:hover:bg-slate-800 transition opacity-80 sm:opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                    data-id="${safeId}" title="${escapeHtml(dict.deleteTxBtn)}" aria-label="${escapeHtml(dict.deleteTxBtn)}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-2">
        <div class="flex items-center justify-between px-2 text-xs font-semibold text-slate-400">
          <span>${escapeHtml(dateLabel)}</span>
          ${dayTotalExpense > 0 ? `<span>${escapeHtml(dict.dailyExpense(sym, formatMoney(dayTotalExpense, state.currency)))}</span>` : ''}
        </div>
        <div class="space-y-1.5">
          ${itemsHtml}
        </div>
      </div>
    `;
  }).join('');

  // Row click to edit transaction
  container.querySelectorAll('.tx-item').forEach(row => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('.delete-tx-btn') || e.target.closest('.edit-tx-btn')) return;
      const id = row.getAttribute('data-id');
      window.openEditModal(id);
    });
  });

  // Edit button click
  container.querySelectorAll('.edit-tx-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      window.openEditModal(id);
    });
  });

  // Delete button click
  container.querySelectorAll('.delete-tx-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const idx = state.transactions.findIndex(t => t.id === id);
      if (idx === -1) return;
      const removedTx = state.transactions[idx];
      state.transactions = state.transactions.filter(t => t.id !== id);
      persistData();
      checkDueRecurring();

      const curDict = I18N[state.lang] || I18N.en;
      const label = getItemTitle(removedTx) || getCategoryMeta(removedTx.type, removedTx.category).name;
      showToast(curDict.deletedTxToast(label), {
        actionLabel: curDict.undoBtn,
        duration: 5000,
        onAction: () => {
          if (!state.transactions.some(t => t.id === removedTx.id)) {
            const insertAt = Math.min(idx, state.transactions.length);
            state.transactions.splice(insertAt, 0, removedTx);
            persistData();
            checkDueRecurring();
            showToast((I18N[state.lang] || I18N.en).restoredToast, { variant: 'success', duration: 2000 });
          }
        }
      });
    });
  });
}

// ================= AI FINANCIAL ADVISOR PROMPT PACKAGER =================
function copyAIPrompt() {
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  const monthStr = `${year}-${String(month).padStart(2, '0')}`;
  const sym = getCurrencySymbol();
  const dict = I18N[state.lang] || I18N.en;

  const monthTxs = sortTransactionsDesc(state.transactions.filter(t => t.date.startsWith(monthStr)));
  let income = 0;
  let expense = 0;
  const catSums = {};

  monthTxs.forEach(t => {
    const amt = convertTxToBase(t);
    if (t.type === 'income') income += amt;
    if (t.type === 'expense') {
      expense += amt;
      catSums[t.category] = (catSums[t.category] || 0) + amt;
    }
  });

  const net = income - expense;
  const rate = income > 0 ? Math.round((net / income) * 100) : 0;
  const sortedCats = Object.entries(catSums).sort((a, b) => b[1] - a[1]);
  const formatTxPromptAmount = (t) => {
    const tCurr = t.currency || state.currency;
    const tSym = (CURRENCIES[tCurr] && CURRENCIES[tCurr].symbol) || sym;
    const orig = `${tSym}${formatMoney(t.amount, tCurr)}`;
    if (tCurr !== state.currency) {
      return `${orig} (≈ ${sym}${formatMoney(convertTxToBase(t), state.currency)})`;
    }
    return orig;
  };

  const isEn = state.lang === 'en';
  const catLines = sortedCats.map(([catId, amt]) => {
    const meta = getCategoryMeta('expense', catId);
    const pct = expense > 0 ? Math.round((amt / expense) * 100) : 0;
    return `- ${meta.name} (${meta.icon}): ${sym}${formatMoney(amt)} (${pct}%)`;
  }).join('\n') || (isEn ? '- No expense records for this month' : '- 本月尚無支出紀錄');

  const recurringLines = state.recurring.map(r => {
    const cat = getCategoryMeta(r.type, r.category);
    const title = getItemTitle(r) || cat.name;
    const schedule = dict.recurringItemSub(r.day, r.type, r.freq);
    const rSym = (CURRENCIES[r.currency] && CURRENCIES[r.currency].symbol) || sym;
    return `- ${title}: ${schedule} · ${rSym}${formatMoney(r.amount, r.currency)}`;
  }).join('\n') || (isEn ? '- No recurring items configured' : '- 目前無設定固定週期收支');

  const topExpenses = monthTxs
    .filter(t => t.type === 'expense')
    .sort((a, b) => convertTxToBase(b) - convertTxToBase(a))
    .slice(0, 5)
    .map((t, idx) => {
      const cat = getCategoryMeta(t.type, t.category);
      const title = getItemTitle(t) || cat.name;
      return `${idx + 1}. ${title} (${t.date}): ${formatTxPromptAmount(t)}`;
    })
    .join('\n') || (isEn ? 'None' : '無');

  const txListSample = monthTxs.slice(0, 25).map(t => {
    const sign = t.type === 'expense' ? '-' : '+';
    const cat = getCategoryMeta(t.type, t.category);
    const title = getItemTitle(t);
    const displayDesc = title ? `${title} (${cat.name})` : cat.name;
    return `- ${t.date} | ${displayDesc} | ${sign}${formatTxPromptAmount(t)}`;
  }).join('\n') || (isEn ? 'No records for this month' : '本月尚無明細');

  let promptText = '';

  if (isEn) {
    promptText = `# Personal Financial Review & Budget Analysis Request (from PocketFlow)

Hello! Please act as my "Personal Financial Advisor and Budgeting Coach".
Here are my actual income, expense, and transaction details from PocketFlow for ${dict.months[month - 1]} ${year}. Please conduct a comprehensive financial health assessment and provide actionable savings tips:

---

## 📊 Monthly Financial Overview
- Currency: ${state.currency} (${sym})
- Total Income: ${sym}${formatMoney(income)}
- Total Expense: ${sym}${formatMoney(expense)}
- Net Balance (Savings): ${sym}${formatMoney(net)}
- Savings Rate: ${rate}%

## 🍩 Expense Breakdown by Category
${catLines}

## 🔍 Top 5 Largest Expenses
${topExpenses}

## 🔄 Monthly Recurring Items
${recurringLines}

## 📝 Transaction Details Sample
${txListSample}
${monthTxs.length > 25 ? `\n(and ${monthTxs.length - 25} smaller transactions omitted)` : ''}

---

## 🎯 Based on the data above, please answer these 4 questions:
1. **[Financial Health Score (1-10)]**: Evaluating my savings rate, income-to-expense ratio, and recurring overhead, how healthy are my finances?
2. **[Spending Blind Spots & "Latte Factor"]**: Based on the transactions, are there discretionary, recurring, or optimizable hidden expenses?
3. **[50/30/20 Budget Recommendations]**: Help me reallocate next month's budget (50% Needs, 30% Wants, 20% Savings & Debt/Investments).
4. **[3 Concrete Action Steps for Next Month]**: Give me 3 high-impact, easy-to-adopt micro-habits to cut unnecessary spending.

Thank you! Please provide a structured, friendly, and professional response in English.`;
  } else {
    promptText = `# 財務健檢與預算分析請求 (來自 PocketFlow 記帳本)

你好！請擔任我的「個人專屬財務顧問與理財教練」。
以下是我在 PocketFlow 記帳本中本月份（${year}年 ${month}月）的真實收支與花費數據，請為我進行專業的財務評估與省錢健檢：

---

## 📊 本月財務數據概覽
- 記帳幣別：${state.currency} (${sym})
- 本月總收入：${sym}${formatMoney(income)}
- 本月總支出：${sym}${formatMoney(expense)}
- 本月結餘 (淨儲蓄)：${sym}${formatMoney(net)}
- 本月儲蓄率：${rate}%

## 🍩 支出分類佔比排行
${catLines}

## 🔍 本月前 5 大單筆支出項目
${topExpenses}

## 🔄 每月固定週期收支 (Recurring)
${recurringLines}

## 📝 本月消費明細清單
${txListSample}
${monthTxs.length > 25 ? `\n(還有 ${monthTxs.length - 25} 筆較小金額紀錄已略過)` : ''}

---

## 🎯 請針對以上數據，為我回答以下 4 個問題：
1. **【財務健康指數 (1-10分)】**：以我的儲蓄率、收支比與固定開銷比例，整體健康度如何？
2. **【花費盲點與「拿鐵因子」】**：根據明細，是否有非必要、重複性或可優化的隱形開銷？
3. **【50/30/20 預算調整建議】**：請幫我重新規劃下個月的預算分配（50% 必要需求、30% 彈性渴望、20% 儲蓄投資）。
4. **【下個月 3 個具體省錢行動】**：給我 3 個下個月容易落地執行的省錢微習慣。

謝謝！請用親切、專業、條理分明的繁體中文回答我。`;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(promptText).then(showCopiedSuccess).catch(() => fallbackCopy(promptText));
  } else {
    fallbackCopy(promptText);
  }
}

function showCopiedSuccess() {
  const btnText = document.getElementById('copy-ai-btn-text');
  if (!btnText) return;
  const dict = I18N[state.lang] || I18N.en;
  const oldText = btnText.textContent;
  btnText.textContent = dict.copyAiSuccess;
  setTimeout(() => {
    btnText.textContent = oldText;
  }, 3500);
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showCopiedSuccess();
}

// ================= DATA SAFETY & BACKUP HELPERS =================
function getDeviceId() {
  try {
    let id = (localStorage.getItem(DEVICE_ID_KEY) || '').trim();
    if (!id) {
      id = generateId('dev');
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch (_) {
    return 'dev_ephemeral';
  }
}

function getLedgerSummary(transactions = [], recurring = []) {
  let latestDate = '';
  if (Array.isArray(transactions)) {
    transactions.forEach(tx => {
      if (tx && typeof tx.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(tx.date)) {
        if (!latestDate || tx.date > latestDate) latestDate = tx.date;
      }
    });
  }
  return {
    txCount: Array.isArray(transactions) ? transactions.length : 0,
    recCount: Array.isArray(recurring) ? recurring.length : 0,
    latestDate
  };
}

function formatDisplayDateTime(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '';
  return state.lang === 'zh-TW'
    ? `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
    : d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function hasCloudConflict(existingFile, localSyncIso, localLastRev) {
  if (!existingFile) return false;
  if (localLastRev && existingFile.headRevisionId && existingFile.headRevisionId !== localLastRev) {
    return true;
  }
  if (!localSyncIso) return true;
  const cloudMs = existingFile.modifiedTime ? Date.parse(existingFile.modifiedTime) : NaN;
  const localSyncMs = Date.parse(localSyncIso);
  if (Number.isFinite(cloudMs) && Number.isFinite(localSyncMs) && cloudMs - localSyncMs > 5000) {
    return true;
  }
  return false;
}

function buildBackupPayload() {
  const summary = getLedgerSummary(state.transactions, state.recurring);
  return {
    appName: 'PocketFlow',
    version: 1,
    exportedAt: new Date().toISOString(),
    deviceId: getDeviceId(),
    isDemo: Boolean(state.isDemo),
    txCount: summary.txCount,
    latestTxDate: summary.latestDate,
    language: state.lang,
    palette: state.palette,
    currency: state.currency,
    fxRates: state.fxRates,
    fxUpdatedAt: state.fxUpdatedAt,
    customCategories: state.customCategories,
    transactions: state.transactions,
    recurring: state.recurring
  };
}

function canSaveSafetySnapshot(isDemo, transactions, recurring) {
  if (isDemo) return false;
  return (Array.isArray(transactions) && transactions.length > 0) ||
    (Array.isArray(recurring) && recurring.length > 0);
}

function saveSafetySnapshot(reason = 'manual') {
  if (!canSaveSafetySnapshot(state.isDemo, state.transactions, state.recurring)) return false;
  try {
    const snapshot = {
      savedAt: new Date().toISOString(),
      reason,
      language: state.lang,
      palette: state.palette,
      currency: state.currency,
      fxRates: state.fxRates,
      fxUpdatedAt: state.fxUpdatedAt,
      customCategories: state.customCategories,
      transactions: state.transactions,
      recurring: state.recurring
    };
    localStorage.setItem(SAFETY_SNAPSHOT_KEY, JSON.stringify(snapshot));
    updateSafetySnapshotUI();
    return true;
  } catch (e) {
    console.warn('Failed to save safety snapshot:', e);
    return false;
  }
}

function loadSafetySnapshot() {
  try {
    const raw = localStorage.getItem(SAFETY_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch (_) {
    return null;
  }
}

function updateSafetySnapshotUI() {
  const box = document.getElementById('safety-snapshot-box');
  const infoEl = document.getElementById('safety-snapshot-info');
  if (!box || !infoEl) return;
  const snapshot = loadSafetySnapshot();
  if (!snapshot) {
    box.classList.add('hidden');
    return;
  }
  const dict = I18N[state.lang] || I18N.en;
  const timeStr = formatDisplayDateTime(snapshot.savedAt) || '-';
  infoEl.textContent = dict.safetySnapshotDesc(timeStr, snapshot.transactions.length);
  box.classList.remove('hidden');
}

function applyRestoredData(data, sanitizedTxs, sanitizedRecs, { closeSettings = true } = {}) {
  state.transactions = sanitizedTxs;
  state.recurring = sanitizedRecs;
  if (data.currency && CURRENCIES[data.currency]) state.currency = data.currency;
  if (data.palette && MORANDI_PALETTES[data.palette]) {
    applyPalette(data.palette);
  }
  if (data.fxRates && typeof data.fxRates === 'object') {
    saveFxRates(data.fxRates, typeof data.fxUpdatedAt === 'string' ? data.fxUpdatedAt : null);
  }
  if (data.customCategories && typeof data.customCategories === 'object') {
    setCustomCategories(data.customCategories);
  }
  if (data.language && I18N[data.language]) state.lang = data.language;
  state.isDemo = false;
  localStorage.setItem('pocketflow_is_demo', 'false');

  cancelEditRecurring();
  persistData();
  initCurrency();
  applyLanguage();
  checkDueRecurring();
  updateDemoBanner();
  updateSafetySnapshotUI();

  if (closeSettings) {
    const settingsModal = document.getElementById('settings-modal');
    if (settingsModal) {
      settingsModal.classList.add('hidden');
      settingsModal.classList.remove('flex');
    }
  }
}

async function restoreSafetySnapshot() {
  const snapshot = loadSafetySnapshot();
  if (!snapshot) return;
  const dict = I18N[state.lang] || I18N.en;
  const timeStr = formatDisplayDateTime(snapshot.savedAt) || '-';
  const sanitizedTxs = snapshot.transactions.map(item => sanitizeImportedRecord(item, false)).filter(Boolean);
  const sanitizedRecs = Array.isArray(snapshot.recurring)
    ? snapshot.recurring.map(item => sanitizeImportedRecord(item, true)).filter(Boolean)
    : [];

  const confirmed = await showConfirmDialog({
    title: dict.safetySnapshotTitle,
    message: dict.safetySnapshotRestoreConfirm(timeStr, sanitizedTxs.length)
  });
  if (!confirmed) return;

  saveSafetySnapshot('before_snapshot_restore');
  applyRestoredData(snapshot, sanitizedTxs, sanitizedRecs);
  showToast(dict.safetySnapshotRestored, { variant: 'success' });
}

// ================= DATA EXPORT & IMPORT =================
function exportJSON() {
  const data = buildBackupPayload();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pocketflow-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportCSV() {
  const isEn = state.lang === 'en';
  let csv = isEn
    ? '\uFEFFDate,Type,Title,Category,Amount,Currency,BaseAmount,BaseCurrency\n'
    : '\uFEFF日期,類型,項目名稱,分類,金額,幣別,換算金額,主幣別\n';

  state.transactions.forEach(t => {
    const meta = getCategoryMeta(t.type, t.category);
    const title = getItemTitle(t);
    const typeLabel = t.type === 'expense' ? (isEn ? 'Expense' : '支出') : (isEn ? 'Income' : '收入');
    const baseAmt = Number(convertTxToBase(t).toFixed(2));
    const row = [
      escapeCsvCell(t.date),
      escapeCsvCell(typeLabel),
      escapeCsvCell(title || ''),
      escapeCsvCell(meta.name),
      escapeCsvCell(t.amount),
      escapeCsvCell(t.currency || state.currency),
      escapeCsvCell(baseAmt),
      escapeCsvCell(state.currency)
    ];
    csv += `${row.join(',')}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pocketflow-transactions-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJSON(e) {
  const file = e.target.files[0];
  if (!file) return;
  const dict = I18N[state.lang] || I18N.en;

  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const data = JSON.parse(event.target.result);
      if (Array.isArray(data.transactions)) {
        const sanitizedTxs = data.transactions
          .map(item => sanitizeImportedRecord(item, false))
          .filter(Boolean);
        const sanitizedRecs = Array.isArray(data.recurring)
          ? data.recurring.map(item => sanitizeImportedRecord(item, true)).filter(Boolean)
          : [];
        const demoNote = data.isDemo === true ? (dict.importDemoWarning || '') : '';
        if (await showConfirmDialog({
          title: dict.importJsonBtn,
          message: `${dict.importConfirm(sanitizedTxs.length)}${demoNote}`,
          danger: data.isDemo === true
        })) {
          saveSafetySnapshot('import_json');
          applyRestoredData(data, sanitizedTxs, sanitizedRecs);
          showToast(dict.importSuccess, { variant: 'success' });
        }
      } else {
        showToast(dict.importInvalid, { variant: 'error' });
      }
    } catch (err) {
      showToast(dict.importError, { variant: 'error' });
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ================= GOOGLE DRIVE BACKUP & RESTORE =================
function getGoogleClientId() {
  const custom = (localStorage.getItem(GDRIVE_CLIENT_ID_KEY) || '').trim();
  return custom || DEFAULT_GDRIVE_CLIENT_ID;
}

function updateGoogleDriveStatusUI() {
  const dict = I18N[state.lang] || I18N.en;
  const statusBadge = document.getElementById('gdrive-status-badge');
  const disconnectBtn = document.getElementById('gdrive-disconnect-btn');
  const lastBackupText = document.getElementById('gdrive-last-backup-text');
  const clientIdInput = document.getElementById('gdrive-client-id-input');

  const customClientId = (localStorage.getItem(GDRIVE_CLIENT_ID_KEY) || '').trim();
  const clientId = getGoogleClientId();
  if (clientIdInput) {
    clientIdInput.setAttribute('placeholder', dict.gdriveClientIdPlaceholder || '123456...apps.googleusercontent.com');
    if (document.activeElement !== clientIdInput) {
      clientIdInput.value = customClientId;
    }
  }

  const isConnected = localStorage.getItem(GDRIVE_CONNECTED_KEY) === 'true';
  const userEmail = localStorage.getItem(GDRIVE_USER_EMAIL_KEY);
  const hasActiveToken = Boolean(gdriveAccessToken && Date.now() < gdriveTokenExpiresAt - 10000);

  // Status Badge & Disconnect Button
  if (statusBadge) {
    if (hasActiveToken || isConnected) {
      const emailDisplay = userEmail ? ` (${userEmail})` : '';
      statusBadge.textContent = `${dict.gdriveStatusConnected}${emailDisplay}`;
      statusBadge.className = 'text-[10px] px-2 py-0.5 rounded-full font-medium bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400';
      if (disconnectBtn) disconnectBtn.classList.remove('hidden');
    } else if (clientId) {
      statusBadge.textContent = dict.gdriveStatusDisconnected;
      statusBadge.className = 'text-[10px] px-2 py-0.5 rounded-full font-medium bg-slate-200/70 dark:bg-slate-700 text-slate-500 dark:text-slate-400';
      if (disconnectBtn) disconnectBtn.classList.add('hidden');
    } else {
      statusBadge.textContent = dict.gdriveStatusNeedConfig;
      statusBadge.className = 'text-[10px] px-2 py-0.5 rounded-full font-medium bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400';
      if (disconnectBtn) disconnectBtn.classList.add('hidden');
    }
  }

  // Last Backup Info
  if (lastBackupText) {
    const lastBackupIso = localStorage.getItem(GDRIVE_LAST_BACKUP_KEY);
    if (lastBackupIso) {
      lastBackupText.textContent = dict.gdriveLastBackup(formatDisplayDateTime(lastBackupIso));
    } else {
      lastBackupText.textContent = dict.gdriveNoBackup;
    }
  }
}

function setCloudNewerNotice(visible) {
  const notice = document.getElementById('gdrive-cloud-newer-notice');
  if (!notice) return;
  if (visible) {
    notice.classList.remove('hidden');
  } else {
    notice.classList.add('hidden');
  }
}

async function findPocketFlowDriveFile(token, orderByModified = false) {
  const q = encodeURIComponent("name = 'pocketflow-backup.json' and trashed = false");
  const orderParam = orderByModified ? '&orderBy=modifiedTime desc' : '';
  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,modifiedTime,headRevisionId)${orderParam}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (searchRes.status === 401) {
    const err = new Error('Google authorization expired. Please try again.');
    err.status = 401;
    throw err;
  }
  if (!searchRes.ok) {
    const errText = await searchRes.text();
    throw new Error(`Search failed (${searchRes.status}): ${errText}`);
  }
  const searchJson = await searchRes.json();
  return searchJson.files && searchJson.files.length > 0 ? searchJson.files[0] : null;
}

async function checkGoogleDriveSyncStatus() {
  if (!gdriveAccessToken || Date.now() >= gdriveTokenExpiresAt - 30000) return;
  try {
    const existingFile = await findPocketFlowDriveFile(gdriveAccessToken, true);
    if (!existingFile) {
      setCloudNewerNotice(false);
      return;
    }
    const localSyncIso = localStorage.getItem(GDRIVE_LAST_BACKUP_KEY);
    const localLastRev = localStorage.getItem(GDRIVE_LAST_REVISION_KEY);
    setCloudNewerNotice(hasCloudConflict(existingFile, localSyncIso, localLastRev));
  } catch (e) {
    if (e && e.status === 401) {
      clearInMemoryGDriveToken();
      updateGoogleDriveStatusUI();
    }
  }
}

async function fetchGoogleDriveUserInfo(token) {
  try {
    const res = await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      if (data.user && data.user.emailAddress) {
        localStorage.setItem(GDRIVE_USER_EMAIL_KEY, data.user.emailAddress);
        updateGoogleDriveStatusUI();
      }
    }
  } catch (e) {
    console.log('Failed to fetch Drive user info:', e);
  }
}

function clearInMemoryGDriveToken() {
  gdriveAccessToken = null;
  gdriveTokenExpiresAt = 0;
  try {
    localStorage.removeItem(GDRIVE_TOKEN_KEY);
    localStorage.removeItem(GDRIVE_TOKEN_EXPIRES_KEY);
  } catch (_) {}
}

async function disconnectGoogleDrive() {
  const dict = I18N[state.lang] || I18N.en;
  if (!(await showConfirmDialog({ title: dict.gdriveTitle, message: dict.gdriveDisconnectConfirm, confirmLabel: dict.gdriveDisconnectBtn, danger: true }))) return;

  if (gdriveAccessToken && typeof google !== 'undefined' && google.accounts && google.accounts.oauth2) {
    try {
      google.accounts.oauth2.revoke(gdriveAccessToken, () => {});
    } catch (e) {
      console.log('Revoke token note:', e);
    }
  }

  clearInMemoryGDriveToken();
  localStorage.removeItem(GDRIVE_USER_EMAIL_KEY);
  localStorage.removeItem(GDRIVE_CONNECTED_KEY);
  localStorage.removeItem(GDRIVE_LAST_REVISION_KEY);
  setCloudNewerNotice(false);
  const revPanel = document.getElementById('gdrive-revisions-panel');
  if (revPanel) revPanel.classList.add('hidden');
  updateGoogleDriveStatusUI();
}

function initGoogleDriveClient(callback, forceRefresh = false) {
  const dict = I18N[state.lang] || I18N.en;
  const clientId = getGoogleClientId();

  if (!clientId) {
    showToast(dict.gdriveMissingClientId, { variant: 'error' });
    const panel = document.getElementById('gdrive-config-panel');
    if (panel) panel.classList.remove('hidden');
    const input = document.getElementById('gdrive-client-id-input');
    if (input) input.focus();
    return;
  }

  if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
    showToast(dict.gdriveLibraryLoading, { variant: 'error' });
    return;
  }

  // Reuse unexpired in-memory access token unless forceRefresh is requested
  if (!forceRefresh && gdriveAccessToken && Date.now() < gdriveTokenExpiresAt - 30000) {
    callback(gdriveAccessToken);
    return;
  }

  try {
    gdriveTokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/drive.file',
      callback: (response) => {
        if (response.error) {
          console.error('Google OAuth error:', response);
          if (response.error !== 'popup_closed_by_user') {
            showToast(dict.gdriveBackupError(response.error_description || response.error), { variant: 'error' });
          }
          return;
        }
        gdriveAccessToken = response.access_token;
        const expiresInSec = parseInt(response.expires_in, 10) || 3599;
        gdriveTokenExpiresAt = Date.now() + expiresInSec * 1000;
        localStorage.setItem(GDRIVE_CONNECTED_KEY, 'true');
        fetchGoogleDriveUserInfo(gdriveAccessToken);
        updateGoogleDriveStatusUI();
        callback(gdriveAccessToken);
      }
    });

    gdriveTokenClient.requestAccessToken({ prompt: '' });
  } catch (err) {
    console.error('GIS initialization error:', err);
    showToast(err.message || 'Google Auth Error', { variant: 'error' });
  }
}

function buildDriveConflictMessage(existingFile, cloudData) {
  const dict = I18N[state.lang] || I18N.en;
  const cloudTimeIso = (cloudData && cloudData.exportedAt) || (existingFile && existingFile.modifiedTime) || '';
  const cloudDate = formatDisplayDateTime(cloudTimeIso) || '-';
  const localSyncIso = localStorage.getItem(GDRIVE_LAST_BACKUP_KEY);
  const localSync = localSyncIso ? formatDisplayDateTime(localSyncIso) : '';
  const localSummary = getLedgerSummary(state.transactions, state.recurring);

  if (cloudData && Array.isArray(cloudData.transactions)) {
    const cloudSummary = getLedgerSummary(cloudData.transactions, cloudData.recurring);
    const sameDevice = cloudData.deviceId && cloudData.deviceId === getDeviceId();
    const cloudSource = sameDevice ? dict.gdriveConflictSameDevice : dict.gdriveConflictOtherDevice;
    return dict.gdriveConflictDetail({
      cloudDate,
      cloudCount: cloudSummary.txCount,
      cloudLatest: cloudSummary.latestDate,
      cloudSource,
      localCount: localSummary.txCount,
      localLatest: localSummary.latestDate,
      localSync
    });
  }
  return dict.gdriveOverwriteConfirm(cloudDate);
}

async function confirmAndApplyDriveBackup(data, { title, fallbackModifiedTime = '', headRevisionId = '', recordRevisionId = true } = {}) {
  const dict = I18N[state.lang] || I18N.en;
  if (!data || !Array.isArray(data.transactions)) {
    showToast(dict.importInvalid, { variant: 'error' });
    return false;
  }

  const dateStr = formatDisplayDateTime(data.exportedAt || fallbackModifiedTime) || '-';
  const sanitizedTxs = data.transactions
    .map(item => sanitizeImportedRecord(item, false))
    .filter(Boolean);
  const sanitizedRecs = Array.isArray(data.recurring)
    ? data.recurring.map(item => sanitizeImportedRecord(item, true)).filter(Boolean)
    : [];

  const confirmed = await showConfirmDialog({
    title: title || dict.gdriveTitle,
    message: dict.gdriveRestoreConfirm(dateStr, sanitizedTxs.length)
  });
  if (!confirmed) return false;

  saveSafetySnapshot('restore_gdrive');
  localStorage.setItem(GDRIVE_LAST_BACKUP_KEY, fallbackModifiedTime || new Date().toISOString());
  if (recordRevisionId && headRevisionId) {
    localStorage.setItem(GDRIVE_LAST_REVISION_KEY, headRevisionId);
  } else {
    localStorage.removeItem(GDRIVE_LAST_REVISION_KEY);
  }
  setCloudNewerNotice(false);
  applyRestoredData(data, sanitizedTxs, sanitizedRecs);
  updateGoogleDriveStatusUI();
  showToast(dict.gdriveRestoreSuccess, { variant: 'success' });
  return true;
}

async function backupToGoogleDrive(retried = false) {
  const dict = I18N[state.lang] || I18N.en;
  if (state.isDemo) {
    showToast(dict.gdriveDemoBackupBlocked, { variant: 'error', duration: 5500 });
    return;
  }
  if (state.transactions.length === 0 && state.recurring.length === 0) {
    const confirmEmpty = await showConfirmDialog({
      title: dict.gdriveTitle,
      message: dict.gdriveEmptyBackupConfirm,
      confirmLabel: dict.gdriveBackupBtn,
      danger: true
    });
    if (!confirmEmpty) return;
  }

  const backupBtn = document.getElementById('gdrive-backup-btn');
  const backupLabel = document.getElementById('gdrive-backup-label');
  const originalLabel = backupLabel ? backupLabel.textContent : '';

  initGoogleDriveClient(async (token) => {
    try {
      if (backupBtn) backupBtn.disabled = true;
      if (backupLabel) backupLabel.textContent = dict.gdriveBackingUp;

      const backupData = buildBackupPayload();

      let existingFile = null;
      try {
        existingFile = await findPocketFlowDriveFile(token, true);
      } catch (err) {
        if (err && err.status === 401) {
          clearInMemoryGDriveToken();
          updateGoogleDriveStatusUI();
          if (!retried) {
            backupToGoogleDrive(true);
            return;
          }
        }
        throw err;
      }

      const localSyncIso = localStorage.getItem(GDRIVE_LAST_BACKUP_KEY);
      const localLastRev = localStorage.getItem(GDRIVE_LAST_REVISION_KEY);
      if (hasCloudConflict(existingFile, localSyncIso, localLastRev)) {
        setCloudNewerNotice(true);
        let cloudData = null;
        try {
          const previewRes = await fetch(`https://www.googleapis.com/drive/v3/files/${existingFile.id}?alt=media`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (previewRes.ok) {
            cloudData = await previewRes.json();
          }
        } catch (_) {}

        const confirmed = await showConfirmDialog({
          title: dict.gdriveConflictTitle,
          message: buildDriveConflictMessage(existingFile, cloudData),
          confirmLabel: dict.gdriveOverwriteConfirmBtn,
          cancelLabel: dict.gdriveOverwriteCancelBtn,
          danger: true
        });
        if (!confirmed) return;
      }

      let uploadRes;
      if (existingFile) {
        uploadRes = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${existingFile.id}?uploadType=media&fields=id,modifiedTime,headRevisionId`, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json; charset=UTF-8'
          },
          body: JSON.stringify(backupData, null, 2)
        });
      } else {
        const metadata = {
          name: 'pocketflow-backup.json',
          mimeType: 'application/json'
        };
        const boundary = '-------pocketflow_multipart_' + Date.now();
        const delimiter = `\r\n--${boundary}\r\n`;
        const closeDelim = `\r\n--${boundary}--`;

        const multipartBody =
          delimiter +
          'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
          JSON.stringify(metadata) +
          delimiter +
          'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
          JSON.stringify(backupData, null, 2) +
          closeDelim;

        uploadRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime,headRevisionId', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': `multipart/related; boundary=${boundary}`
          },
          body: multipartBody
        });
      }

      if (!uploadRes.ok) {
        const errText = await uploadRes.text();
        throw new Error(`${existingFile ? 'Update' : 'Create'} failed (${uploadRes.status}): ${errText}`);
      }

      const uploadedMeta = await uploadRes.json().catch(() => null);
      localStorage.setItem(GDRIVE_LAST_BACKUP_KEY, (uploadedMeta && uploadedMeta.modifiedTime) || new Date().toISOString());
      if (uploadedMeta && uploadedMeta.headRevisionId) {
        localStorage.setItem(GDRIVE_LAST_REVISION_KEY, uploadedMeta.headRevisionId);
      }
      setCloudNewerNotice(false);
      updateGoogleDriveStatusUI();
      showToast(dict.gdriveBackupSuccess, { variant: 'success' });
    } catch (err) {
      console.error('Google Drive backup error:', err);
      showToast(dict.gdriveBackupError(err.message || 'Unknown error'), { variant: 'error' });
    } finally {
      if (backupBtn) backupBtn.disabled = false;
      if (backupLabel) backupLabel.textContent = originalLabel;
    }
  }, retried);
}

async function restoreFromGoogleDrive(retried = false) {
  const dict = I18N[state.lang] || I18N.en;
  const restoreBtn = document.getElementById('gdrive-restore-btn');
  const restoreLabel = document.getElementById('gdrive-restore-label');
  const originalLabel = restoreLabel ? restoreLabel.textContent : '';

  initGoogleDriveClient(async (token) => {
    try {
      if (restoreBtn) restoreBtn.disabled = true;
      if (restoreLabel) restoreLabel.textContent = dict.gdriveRestoring;

      let targetFile = null;
      try {
        targetFile = await findPocketFlowDriveFile(token, true);
      } catch (err) {
        if (err && err.status === 401) {
          clearInMemoryGDriveToken();
          updateGoogleDriveStatusUI();
          if (!retried) {
            restoreFromGoogleDrive(true);
            return;
          }
        }
        throw err;
      }

      if (!targetFile) {
        showToast(dict.gdriveRestoreNotFound, { variant: 'error' });
        return;
      }

      const contentRes = await fetch(`https://www.googleapis.com/drive/v3/files/${targetFile.id}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!contentRes.ok) {
        const errText = await contentRes.text();
        throw new Error(`Download failed (${contentRes.status}): ${errText}`);
      }

      const data = await contentRes.json();
      await confirmAndApplyDriveBackup(data, {
        title: dict.gdriveTitle,
        fallbackModifiedTime: targetFile.modifiedTime,
        headRevisionId: targetFile.headRevisionId,
        recordRevisionId: true
      });
    } catch (err) {
      console.error('Google Drive restore error:', err);
      showToast(dict.gdriveRestoreError(err.message || 'Unknown error'), { variant: 'error' });
    } finally {
      if (restoreBtn) restoreBtn.disabled = false;
      if (restoreLabel) restoreLabel.textContent = originalLabel;
    }
  }, retried);
}

async function restoreDriveRevision(fileId, revisionId, modifiedTime, isHeadRevision, retried = false) {
  const dict = I18N[state.lang] || I18N.en;
  initGoogleDriveClient(async (token) => {
    try {
      const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/revisions/${revisionId}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) {
        clearInMemoryGDriveToken();
        updateGoogleDriveStatusUI();
        if (!retried) {
          restoreDriveRevision(fileId, revisionId, modifiedTime, isHeadRevision, true);
          return;
        }
        throw new Error('Google authorization expired. Please try again.');
      }
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Download failed (${res.status}): ${errText}`);
      }
      const data = await res.json();
      await confirmAndApplyDriveBackup(data, {
        title: dict.gdriveHistoryTitle,
        fallbackModifiedTime: modifiedTime,
        headRevisionId: revisionId,
        recordRevisionId: Boolean(isHeadRevision)
      });
    } catch (err) {
      console.error('Google Drive revision restore error:', err);
      showToast(dict.gdriveRestoreError(err.message || 'Unknown error'), { variant: 'error' });
    }
  }, retried);
}

async function loadGoogleDriveRevisions(retried = false) {
  const dict = I18N[state.lang] || I18N.en;
  const listEl = document.getElementById('gdrive-revisions-list');
  if (!listEl) return;

  listEl.innerHTML = `<p class="text-[11px] text-slate-400 py-2 text-center">${escapeHtml(dict.gdriveHistoryLoading)}</p>`;

  initGoogleDriveClient(async (token) => {
    try {
      let targetFile = null;
      try {
        targetFile = await findPocketFlowDriveFile(token, true);
      } catch (err) {
        if (err && err.status === 401) {
          clearInMemoryGDriveToken();
          updateGoogleDriveStatusUI();
          if (!retried) {
            loadGoogleDriveRevisions(true);
            return;
          }
        }
        throw err;
      }

      if (!targetFile) {
        listEl.innerHTML = `<p class="text-[11px] text-slate-400 py-2 text-center">${escapeHtml(dict.gdriveRestoreNotFound)}</p>`;
        return;
      }

      const revRes = await fetch(`https://www.googleapis.com/drive/v3/files/${targetFile.id}/revisions?pageSize=20&fields=revisions(id,modifiedTime,size)`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (revRes.status === 401) {
        clearInMemoryGDriveToken();
        updateGoogleDriveStatusUI();
        if (!retried) {
          loadGoogleDriveRevisions(true);
          return;
        }
        throw new Error('Google authorization expired. Please try again.');
      }
      if (!revRes.ok) {
        const errText = await revRes.text();
        throw new Error(`Revisions failed (${revRes.status}): ${errText}`);
      }

      const revJson = await revRes.json();
      const revisions = Array.isArray(revJson.revisions) ? revJson.revisions.slice().reverse().slice(0, 15) : [];
      if (revisions.length === 0) {
        listEl.innerHTML = `<p class="text-[11px] text-slate-400 py-2 text-center">${escapeHtml(dict.gdriveHistoryEmpty)}</p>`;
        return;
      }

      listEl.innerHTML = '';
      revisions.forEach((rev, idx) => {
        const isCurrent = rev.id === targetFile.headRevisionId || idx === 0;
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/80';

        const info = document.createElement('div');
        info.className = 'min-w-0 flex-1';

        const timeLine = document.createElement('div');
        timeLine.className = 'text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5';
        const timeText = document.createElement('span');
        timeText.textContent = formatDisplayDateTime(rev.modifiedTime) || rev.id;
        timeLine.appendChild(timeText);

        if (isCurrent) {
          const badge = document.createElement('span');
          badge.className = 'text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:text-indigo-400 font-bold';
          badge.textContent = dict.gdriveHistoryCurrent;
          timeLine.appendChild(badge);
        }
        info.appendChild(timeLine);

        if (rev.size) {
          const sizeLine = document.createElement('div');
          sizeLine.className = 'text-[10px] text-slate-400 font-mono';
          const kb = (Number(rev.size) / 1024).toFixed(1);
          sizeLine.textContent = `${kb} KB`;
          info.appendChild(sizeLine);
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'shrink-0 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold border border-slate-200 dark:border-slate-600 transition';
        btn.textContent = dict.gdriveHistoryRestoreBtn;
        btn.addEventListener('click', () => {
          restoreDriveRevision(targetFile.id, rev.id, rev.modifiedTime, isCurrent);
        });

        row.appendChild(info);
        row.appendChild(btn);
        listEl.appendChild(row);
      });
    } catch (err) {
      console.error('Google Drive revisions error:', err);
      listEl.innerHTML = `<p class="text-[11px] text-rose-500 py-2 text-center">${escapeHtml(dict.gdriveHistoryLoadError(err.message || 'Unknown error'))}</p>`;
    }
  }, retried);
}

// Register Service Worker for PWA with non-disruptive update notification
function initPwaServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  let hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;

  const triggerPwaReload = () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  };

  const showPwaUpdateBanner = () => {
    const banner = document.getElementById('pwa-update-banner');
    if (banner) {
      banner.classList.remove('hidden');
    }
  };

  const updateBtn = document.getElementById('pwa-update-btn');
  if (updateBtn) {
    updateBtn.addEventListener('click', triggerPwaReload);
  }

  // Prompt user cleanly via banner when a new SW takes control (avoid mid-session jarring reloads)
  if (typeof navigator.serviceWorker.addEventListener === 'function') {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController) {
        hadController = true;
        return;
      }
      showPwaUpdateBanner();
    });
  }

  window.addEventListener('load', () => {
    // updateViaCache: 'none' bypasses HTTP caching for sw.js byte checks
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      // Actively check for SW updates when page loads
      reg.update().catch(() => {});

      // If an update is downloaded & ready
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showPwaUpdateBanner();
            }
          });
        }
      });

      // Re-check for updates whenever user returns to the app tab or focuses window
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          reg.update().catch(() => {});
        }
      });
      window.addEventListener('focus', () => {
        reg.update().catch(() => {});
      });
    }).catch(err => {
      console.log('SW registration note:', err);
    });
  });
}
