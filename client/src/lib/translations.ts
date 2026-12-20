import { PLAN_DAILY_CHECKS, SIGNUP_BONUS_CHECKS, monthlyPlanUsd } from "@shared/planCatalog";
export type Language = "en" | "uk" | "ru" | "es" | "de";

export interface TranslationSchema {
  nav: {
    dashboard: string;
    history: string;
    monitoring: string;
    referral: string;
    pricing: string;
    account: string;
    support: string;
    apiDocs: string;
    teams: string;
    widget: string;
    chat: string;
    guide: string;
    exif: string;
    geoint: string;
    vpn: string;
  };
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    back: string;
    submit: string;
    save: string;
    delete: string;
    search: string;
    close: string;
    copy: string;
    copied: string;
    viewAll: string;
    learnMore: string;
    comingSoon: string;
    or: string;
  };
  auth: {
    login: string;
    logout: string;
    welcome: string;
    signIn: string;
    signInWith: string;
    signInTelegram: string;
    signInGoogle: string;
    noAccount: string;
    createAccount: string;
    loginTitle: string;
    loginSubtitle: string;
    loginDescription: string;
    protectFrom: string;
    cyberThreats: string;
    riskPlatform: string;
    initSecure: string;
    loginSuccess: string;
    loginError: string;
    telegramFailed: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    plans: string;
    features: string;
    subscribe: string;
    free: string;
    pro: string;
    enterprise: string;
    monthly: string;
    yearly: string;
    popular: string;
    savePercent: string;
    currentPlan: string;
    upgrade: string;
    requestsPerDay: string;
    unlimitedRequests: string;
    allModules: string;
    prioritySupport: string;
    apiAccess: string;
    customIntegrations: string;
    paymentUSDT: string;
    forBeginners: string;
    forProfessionals: string;
    forTeams: string;
    perMonth: string;
    perYear: string;
    startFree: string;
    payAmount: string;
    submitApplication: string;
    applicationSent: string;
    applicationSentDesc: string;
    paymentNote: string;
    tronNetwork: string;
    instantProcessing: string;
    selectNetwork: string;
    tonDiscount: string;
    yearlySubscription: string;
    monthlySubscription: string;
    addressCopied: string;
    addressCopiedDesc: string;
    copyError: string;
    copyErrorDesc: string;
    enterTxHash: string;
    txHashOptional: string;
    txHashPlaceholder: string;
    planLabel: string;
    checksPerDay15: string;
    basicAnalysis: string;
    telegramBotAccess: string;
    checkHistory: string;
    checksPerDay100: string;
    aiAnalysis: string;
    pdfReports: string;
    realTimeMonitoring: string;
    apiBeta: string;
    unlimitedChecks: string;
    fullApiAccess: string;
    support247: string;
    customReports: string;
    whiteLabelIntegration: string;
    slaGuarantees: string;
    teamAccess: string;
    forGroups: string;
    newLabel: string;
    groupsAllEnterprise: string;
    groupsTeamMembers: string;
    groupsSharedReports: string;
    groupsTeamDashboard: string;
    groupsRoleManagement: string;
    groupsCentralBilling: string;
    groupsActivityLog: string;
    promoCode: string;
    promoApplied: string;
    cryptoPayOpened: string;
    cryptoPayDesc: string;
    promoInvalid: string;
    promoAppliedLabel: string;
    apply: string;
    uploadScreenshot: string;
    chooseFile: string;
    timerExpired: string;
    timerExpiredDesc: string;
    enterTxOrScreenshot: string;
    expired: string;
    selectPaymentMethod: string;
    cardPaymentDesc: string;
    bankConversionNote: string;
    payWithGooglePay: string;
    payWithApplePay: string;
    payWithCryptoPay: string;
    cryptoPayNote: string;
    cryptoPaySecure: string;
    payWithCard: string;
    recommended: string;
    payWithStars: string;
    starsNote: string;
    starsOfficialPayment: string;
    starsRedirectNote: string;
    starsSecure: string;
    continue: string;
    totalAmount: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    checkTypes: {
      ip: string;
      wallet: string;
      email: string;
      phone: string;
      domain: string;
      url: string;
      cve: string;
      hash: string;
      username: string;
      bot: string;
      card: string;
      password: string;
      dns: string;
      ssl: string;
      mac: string;
      exif: string;
      geoint: string;
    };
    riskLevels: {
      low: string;
      medium: string;
      high: string;
      critical: string;
    };
    recentChecks: string;
    noChecks: string;
    runCheck: string;
    analyzing: string;
    results: string;
    riskScore: string;
    findings: string;
    sources: string;
    downloadPdf: string;
    addToMonitor: string;
    newCheck: string;
    selectModule: string;
    checkDescriptions: {
      ip: string;
      wallet: string;
      email: string;
      phone: string;
      domain: string;
      url: string;
      bot: string;
      cve: string;
      hash: string;
      username: string;
      card: string;
      password: string;
      dns: string;
      ssl: string;
      mac: string;
      exif: string;
      geoint: string;
    };
    checkShortDescs: {
      ip: string;
      wallet: string;
      email: string;
      phone: string;
      domain: string;
      url: string;
      bot: string;
      cve: string;
      hash: string;
      username: string;
      card: string;
      password: string;
      dns: string;
      ssl: string;
      mac: string;
      exif: string;
      geoint: string;
    };
    services: {
      ip: {
        geolocation: string;
        geolocationDesc: string;
        ispInfo: string;
        ispInfoDesc: string;
        proxyVpn: string;
        proxyVpnDesc: string;
        blacklists: string;
        blacklistsDesc: string;
      };
      wallet: {
        patternAnalysis: string;
        patternAnalysisDesc: string;
        mixerDetection: string;
        mixerDetectionDesc: string;
        multiChain: string;
        multiChainDesc: string;
        exchangeUid: string;
        exchangeUidDesc: string;
      };
      email: {
        domainCheck: string;
        domainCheckDesc: string;
        disposable: string;
        disposableDesc: string;
        breachCheck: string;
        breachCheckDesc: string;
        osintScan: string;
        osintScanDesc: string;
      };
      phone: {
        countryCode: string;
        countryCodeDesc: string;
        carrierId: string;
        carrierIdDesc: string;
        formatCheck: string;
        formatCheckDesc: string;
        typeDetection: string;
        typeDetectionDesc: string;
      };
      domain: {
        tldAnalysis: string;
        tldAnalysisDesc: string;
        typosquatting: string;
        typosquattingDesc: string;
        patterns: string;
        patternsDesc: string;
        reputation: string;
        reputationDesc: string;
      };
      url: {
        protocol: string;
        protocolDesc: string;
        shorteners: string;
        shortenersDesc: string;
        phishing: string;
        phishingDesc: string;
        redirectScan: string;
        redirectScanDesc: string;
      };
      bot: {
        tokenVerify: string;
        tokenVerifyDesc: string;
        botInfo: string;
        botInfoDesc: string;
        permissions: string;
        permissionsDesc: string;
        capabilities: string;
        capabilitiesDesc: string;
      };
      cve: {
        nvdLookup: string;
        nvdLookupDesc: string;
        cvssScore: string;
        cvssScoreDesc: string;
        cisaKev: string;
        cisaKevDesc: string;
        recommendations: string;
        recommendationsDesc: string;
      };
      hash: {
        malwareBazaar: string;
        malwareBazaarDesc: string;
        urlhaus: string;
        urlhausDesc: string;
        virusTotal: string;
        virusTotalDesc: string;
        signatureMatch: string;
        signatureMatchDesc: string;
      };
      username: {
        githubProfile: string;
        githubProfileDesc: string;
        socialMedia: string;
        socialMediaDesc: string;
        forums: string;
        forumsDesc: string;
        dataBreaches: string;
        dataBreachesDesc: string;
      };
      card: {
        binLookup: string;
        binLookupDesc: string;
        bankInfo: string;
        bankInfoDesc: string;
        cardType: string;
        cardTypeDesc: string;
        country: string;
        countryDesc: string;
      };
      password: {
        entropyCalc: string;
        entropyCalcDesc: string;
        breachCheck: string;
        breachCheckDesc: string;
        patternDetect: string;
        patternDetectDesc: string;
        crackTime: string;
        crackTimeDesc: string;
      };
      dns: {
        aRecords: string;
        aRecordsDesc: string;
        mxRecords: string;
        mxRecordsDesc: string;
        spfDmarc: string;
        spfDmarcDesc: string;
        dnssec: string;
        dnssecDesc: string;
      };
      ssl: {
        certValidity: string;
        certValidityDesc: string;
        issuerCheck: string;
        issuerCheckDesc: string;
        hstsCheck: string;
        hstsCheckDesc: string;
        sanAnalysis: string;
        sanAnalysisDesc: string;
      };
      mac: {
        ouiLookup: string;
        ouiLookupDesc: string;
        vendorId: string;
        vendorIdDesc: string;
        vmDetect: string;
        vmDetectDesc: string;
        typeAnalysis: string;
        typeAnalysisDesc: string;
      };
      exif: {
        gpsData: string;
        gpsDataDesc: string;
        cameraInfo: string;
        cameraInfoDesc: string;
        dateTime: string;
        dateTimeDesc: string;
        software: string;
        softwareDesc: string;
      };
      geoint: {
        regionHints: string;
        regionHintsDesc: string;
        roadSigns: string;
        roadSignsDesc: string;
        architecture: string;
        architectureDesc: string;
        vegetation: string;
        vegetationDesc: string;
      };
    };
    bulkMode: string;
    singleMode: string;
    bulkPlaceholder: string;
    bulkMax: string;
    bulkComplete: string;
    bulkChecked: string;
    limitReachedTitle: string;
    limitReachedDesc: string;
    enterValueError: string;
    checkError: string;
    resultCopied: string;
    resultCopiedDesc: string;
    copyFailed: string;
    requestSent: string;
    requestSentDesc: string;
    enterTxHash: string;
    paymentAddress: string;
    txHashLabel: string;
    txHashPlaceholder: string;
    submitRequestBtn: string;
    requestWillBeSent: string;
    keyboardShortcuts: string;
    requestsRemaining: string;
    statistics: string;
    checks: string;
    checksToday: string;
    threats: string;
    recentChecksLabel: string;
    systemLoading: string;
    systemActive: string;
    checksRemaining: string;
    whatIsAnalyzed: string;
    checkProgress: string;
    scanInProgress: string;
    bulkScan: string;
    scan: string;
    profile: string;
    subscription: string;
    quickActions: string;
    repeatLastChecks: string;
    all: string;
    enabled: string;
    disabled: string;
    values: string;
    securityScanner: string;
    selectTypeAndEnter: string;
    online: string;
    botSyncOk: string;
    checkPlaceholders: {
      ip: string;
      wallet: string;
      email: string;
      phone: string;
      domain: string;
      url: string;
      bot: string;
      cve: string;
      hash: string;
      username: string;
      card: string;
      password: string;
      dns: string;
      ssl: string;
      mac: string;
      exif: string;
      geoint: string;
    };
    checkLabels: {
      ip: string;
      wallet: string;
      email: string;
      phone: string;
      domain: string;
      url: string;
      bot: string;
      cve: string;
      hash: string;
      username: string;
      card: string;
      password: string;
      dns: string;
      ssl: string;
      mac: string;
      exif: string;
      geoint: string;
    };
  };
  account: {
    title: string;
    profile: string;
    settings: string;
    telegramId: string;
    username: string;
    tier: string;
    requestsLeft: string;
    streak: string;
    streakDays: string;
    language: string;
    notifications: string;
    sessions: string;
    security: string;
    syncInfo: string;
    editProfile: string;
    changePassword: string;
    totalChecks: string;
    activeMonitors: string;
    achievements: string;
    mostUsedTypes: string;
    emailNotifications: string;
    emailNotificationsDesc: string;
    telegramNotifications: string;
    telegramNotificationsDesc: string;
    threatAlerts: string;
    threatAlertsDesc: string;
    updateNotifications: string;
    updateNotificationsDesc: string;
    activeSessions: string;
    currentSession: string;
    lastActive: string;
    riskHunter: string;
    riskHunterDesc: string;
    scamSlayer: string;
    scamSlayerDesc: string;
    streakMaster: string;
    streakMasterDesc: string;
    referralKing: string;
    referralKingDesc: string;
    completed: string;
    interfaceLanguage: string;
    chooseLanguage: string;
    apiKey: string;
    forIntegration: string;
    upgradeForApi: string;
    apiAvailable: string;
    copyKey: string;
    keyCopied: string;
    regenerateKey: string;
    apiKeyDesc: string;
    subscriptionTitle: string;
    currentPlan: string;
    basicPlan: string;
    professionalPlan: string;
    corporatePlan: string;
    upgradePlan: string;
    requests: string;
    remaining: string;
    lastLogin: string;
    sessionsManage: string;
    manage: string;
    referrals: string;
    top: string;
    ref: string;
    sessionDeleted: string;
    sessionDeleteError: string;
    settingsSaved: string;
    settingsSaveError: string;
    apiKeyRegenerated: string;
    apiKeyRegenerateError: string;
    active: string;
    connected: string;
    deleteAllSessions: string;
    allSessionsDeleted: string;
    allSessionsDeleteError: string;
    twoFactorAuth: string;
    twoFactorDesc: string;
    twoFactorEnabled: string;
    twoFactorDisabled: string;
    twoFactorSetup: string;
    twoFactorScanQR: string;
    twoFactorManualKey: string;
    twoFactorEnterCode: string;
    twoFactorVerify: string;
    twoFactorDisable: string;
    twoFactorEnable: string;
    twoFactorSuccess: string;
    twoFactorDisableSuccess: string;
    twoFactorError: string;
    twoFactorInvalidCode: string;
    twoFactorRequired: string;
    twoFactorLoginDesc: string;
    activityHeatmap: string;
    activityLast30Days: string;
    noActivity: string;
    scans: string;
    securityLevel: string;
    levelBeginner: string;
    levelAnalyst: string;
    levelExpert: string;
    levelElite: string;
    pushNotifications: string;
    pushNotificationsDesc: string;
    pushEnabled: string;
    pushDisabled: string;
    pushNotSupported: string;
    pushPermissionDenied: string;
    appInfo: string;
    appVersion: string;
    cacheSize: string;
    lastSync: string;
    calculating: string;
  };
  landing: {
    hero: {
      badge: string;
      title: string;
      titleHighlight: string;
      description: string;
    };
    features: {
      title: string;
      protection: string;
      modules: string;
      modulesDesc: string;
      instant: string;
      realTimeAnalysis: string;
      resultInSeconds: string;
    };
    stats: {
      users: string;
      monitors: string;
      threats: string;
      today: string;
    };
    cta: {
      webDashboard: string;
      telegramBot: string;
      getStarted: string;
      freeStart: string;
      apiIntegration: string;
    };
    activity: string;
    topHunters: string;
    realtime: string;
    trusted: string;
    todayDetected: {
      title: string;
      walletsHighRisk: string;
      domainsComplaints: string;
      phonesMatches: string;
      cta: string;
    };
    whenToUse: {
      badge: string;
      title: string;
      subtitle: string;
      cryptoTitle: string;
      cryptoDesc: string;
      telegramTitle: string;
      telegramDesc: string;
      investTitle: string;
      investDesc: string;
      partnerTitle: string;
      partnerDesc: string;
    };
  };
  monitoring: {
    title: string;
    activeMonitors: string;
    addMonitor: string;
    noMonitors: string;
    noMonitorsHint: string;
    lastCheck: string;
    status: {
      active: string;
      paused: string;
    };
    alertsThisWeek: string;
    lastAlert: string;
    delete: string;
    howItWorks: string;
    learnAbout: string;
    riskTrendUp: string;
    riskTrendDown: string;
    riskTrendStable: string;
    totalMonitors: string;
    alertsTotal: string;
    lastAlertLabel: string;
    addNewMonitor: string;
    addObjectPlaceholder: string;
    selectType: string;
    addButton: string;
    monitorCreated: string;
    monitorCreatedDesc: string;
    monitorError: string;
    monitorErrorDesc: string;
    deleted: string;
    deletedDesc: string;
    enterValueError: string;
    monitoring247: string;
    monitoring247Desc: string;
    instantAlerts: string;
    instantAlertsDesc: string;
    riskTracking: string;
    riskTrackingDesc: string;
    dataSecurity: string;
    dataSecurityDesc: string;
    typeIp: string;
    typeWallet: string;
    typeEmail: string;
    typePhone: string;
    typeDomain: string;
    typeUrl: string;
    typeBot: string;
    typeCve: string;
    typeHash: string;
    typeUsername: string;
    typeCard: string;
    typePassword: string;
    typeDns: string;
    typeSsl: string;
    typeMac: string;
  };
  history: {
    title: string;
    noHistory: string;
    filter: string;
    all: string;
    today: string;
    thisWeek: string;
    thisMonth: string;
    exportCsv: string;
    exportJson: string;
    viewReport: string;
    totalChecks: string;
    thisWeekChecks: string;
    criticalRisks: string;
    pdfDownloaded: string;
    searchPlaceholder: string;
    allTime: string;
    loadingHistory: string;
    nothingFound: string;
    changeFilters: string;
    clearFilters: string;
    emptyHistory: string;
    emptyHistoryHint: string;
    startChecking: string;
    showingResults: string;
    newCheck: string;
    copied: string;
    copiedDesc: string;
    copyError: string;
    riskAll: string;
    riskLow: string;
    riskMedium: string;
    riskHigh: string;
    riskCritical: string;
  };
  referral: {
    title: string;
    yourCode: string;
    yourLink: string;
    referralsCount: string;
    earnings: string;
    invite: string;
    howItWorks: string;
    copyLink: string;
    shareWith: string;
    rewards: string;
    pending: string;
    shareMessage: string;
    codeCopied: string;
    codeCopiedDesc: string;
    linkCopied: string;
    linkCopiedDesc: string;
    copyErrorTitle: string;
    copyErrorDesc: string;
    totalReferrals: string;
    totalBonus: string;
    pendingBonusLabel: string;
    earnedRequests: string;
    starterBonus: string;
    activeBonus: string;
    ambassadorBonus: string;
    eliteBonus: string;
    noReferrals: string;
    inviteFriendsHint: string;
    yourReferrals: string;
    joined: string;
    referralLink: string;
    referralProgram: string;
    inviteFriendsDesc: string;
    yourRefCode: string;
    rewardLevels: string;
    current: string;
    bonus: string;
    waiting: string;
    referralsLabel: string;
    howItWorksTitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    invitedUsers: string;
    copied: string;
    copyBtn: string;
    reversh: {
      title: string;
      description: string;
      name: string;
      phone: string;
      email: string;
      method: string;
      volume: string;
      submit: string;
      success: string;
      successDesc: string;
    };
  };
  time: {
    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    waiting: string;
  };
  errors: {
    networkError: string;
    unauthorized: string;
    notFound: string;
    serverError: string;
    invalidInput: string;
    limitReached: string;
    detectFormat: string;
    parseResponse: string;
    quickCheckFailed: string;
  };
  footer: {
    description: string;
    legal: string;
    termsOfService: string;
    privacyPolicy: string;
    contact: string;
    disclaimer: string;
    disclaimerText: string;
    allRightsReserved: string;
    terms: string;
    privacy: string;
    systemsOnline: string;
  };
  mobile: {
    home: string;
    checks: string;
    checksToday: string;
    history: string;
    monitoring: string;
    referrals: string;
    profile: string;
    pricing: string;
    signInTelegram: string;
    telegramBot: string;
    logout: string;
  };
  threatFeed: {
    title: string;
    subtitle: string;
    autoRefresh: string;
    threatsCount: string;
    typeCve: string;
    typeMalware: string;
    typePhishing: string;
    typeBotnet: string;
    typeRansomware: string;
    typeApt: string;
  };
  support: {
    title: string;
    subtitle: string;
    contactInfo: string;
    email: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sent: string;
    sentDesc: string;
  };
  chat: {
    title: string;
    subtitle: string;
    empty: string;
    placeholder: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      history: "History",
      monitoring: "Monitoring",
      referral: "Referral",
      pricing: "Pricing",
      account: "Account",
      support: "Support",
      apiDocs: "API Docs",
      teams: "Teams",
      widget: "Widget",
      chat: "Chat",
      guide: "Guide",
      exif: "EXIF Metadata",
      geoint: "GEOINT",
      vpn: "VPN",
    },
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      back: "Back",
      submit: "Submit",
      save: "Save",
      delete: "Delete",
      search: "Search",
      close: "Close",
      copy: "Copy",
      copied: "Copied!",
      viewAll: "View all",
      learnMore: "Learn more",
      comingSoon: "Coming soon",
      or: "or",
    },
    auth: {
      login: "Login",
      logout: "Logout",
      welcome: "Welcome",
      signIn: "Sign In",
      signInWith: "Sign in with",
      signInTelegram: "Sign in with Telegram",
      signInGoogle: "Sign in with Google",
      noAccount: "No account?",
      createAccount: "Create account",
      loginTitle: "Account Login",
      loginSubtitle: "Authorize via Telegram for access",
      protectFrom: "Protect yourself from",
      cyberThreats: "cyber threats",
      loginSuccess: "Login successful",
      loginError: "Login error",
      loginDescription: "Sign in to access your security dashboard",
      riskPlatform: "Risk Intelligence Platform",
      initSecure: "Initializing secure connection...",
      telegramFailed: "Telegram authentication failed",
    },
    pricing: {
      title: "Pricing Plans",
      subtitle: "Choose the plan that suits you",
      plans: "Plans",
      features: "Features",
      subscribe: "Subscribe",
      free: "Free",
      pro: "Pro ($10)",
      enterprise: `Enterprise (${monthlyPlanUsd("ENTERPRISE")})`,
      monthly: "Monthly",
      yearly: "Yearly",
      popular: "Most Popular",
      savePercent: "Save 20%",
      currentPlan: "Current Plan",
      upgrade: "Upgrade",
      requestsPerDay: "Requests/Day",
      unlimitedRequests: "Unlimited Requests",
      allModules: "All Modules",
      prioritySupport: "Priority Support",
      apiAccess: "API Access",
      customIntegrations: "Custom Integrations",
      paymentUSDT: "Crypto Payment",
      forBeginners: "For beginners",
      forProfessionals: "For professionals",
      forTeams: "For teams and business",
      perMonth: "/month",
      perYear: "/year",
      startFree: "Start for free",
      payAmount: "Pay",
      submitApplication: "Submit application for",
      applicationSent: "Application submitted!",
      applicationSentDesc: "The administrator will verify your payment shortly",
      paymentNote: "Payment via cryptocurrency. The application will be sent to the administrator for confirmation.",
      tronNetwork: "TRON Network",
      instantProcessing: "Instant processing",
      selectNetwork: "Select network",
      tonDiscount: "TON discount",
      yearlySubscription: "Yearly subscription",
      monthlySubscription: "Monthly subscription",
      addressCopied: "Copied!",
      addressCopiedDesc: "Wallet address copied to clipboard",
      copyError: "Error",
      copyErrorDesc: "Failed to copy address",
      enterTxHash: "Enter TX Hash of the transaction",
      txHashOptional: "TX Hash (optional)",
      txHashPlaceholder: "Enter TX Hash of the transaction...",
      planLabel: "Plan",
      checksPerDay15: `${PLAN_DAILY_CHECKS.FREE} check per day + ${SIGNUP_BONUS_CHECKS} signup bonus`,
      basicAnalysis: "Basic risk analysis",
      telegramBotAccess: "Telegram bot access",
      checkHistory: "Check history",
      checksPerDay100: `${PLAN_DAILY_CHECKS.PRO} checks per day`,
      aiAnalysis: "Extended AI analysis",
      pdfReports: "PDF reports with QR code",
      realTimeMonitoring: "Real-time monitoring",
      apiBeta: "API access (beta)",
      unlimitedChecks: "Unlimited checks",
      fullApiAccess: "Full API access",
      support247: "Dedicated 24/7 support",
      customReports: "Custom reports",
      whiteLabelIntegration: "White-label integration",
      slaGuarantees: "SLA guarantees",
      teamAccess: "Team access",
      forGroups: "For collaborative teams",
      newLabel: "New",
      groupsAllEnterprise: "All Enterprise features included",
      groupsTeamMembers: "Up to 10 team members",
      groupsSharedReports: "Shared report library",
      groupsTeamDashboard: "Team analytics dashboard",
      groupsRoleManagement: "Role-based access control",
      groupsCentralBilling: "Centralized billing",
      groupsActivityLog: "Team activity log",
      promoCode: "Promo code",
      promoApplied: "Promo code applied!",
      cryptoPayOpened: "Crypto Pay opened",
      cryptoPayDesc: "Complete the payment in CryptoBot. Your plan will be activated automatically.",
      promoInvalid: "Invalid promo code",
      promoAppliedLabel: "discount applied",
      apply: "Apply",
      uploadScreenshot: "Upload payment screenshot",
      chooseFile: "Choose file...",
      timerExpired: "Session expired",
      timerExpiredDesc: "Please reopen the payment window",
      enterTxOrScreenshot: "Enter TX Hash or upload a screenshot",
      expired: "Expired",
      selectPaymentMethod: "Select payment method",
      cardPaymentDesc: "Pay with any Visa/Mastercard. Amount in UAH, your bank converts automatically.",
      bankConversionNote: "Amount is in Ukrainian hryvnia (UAH). Your bank will automatically convert from your currency at the current exchange rate.",
      payWithGooglePay: "Pay with Google Pay",
      payWithApplePay: "Pay with Apple Pay",
      payWithCryptoPay: "Pay with Crypto Pay",
      cryptoPayNote: "Pay with any cryptocurrency via Telegram @CryptoBot",
      cryptoPaySecure: "Secure payment via Telegram CryptoBot",
      payWithCard: "Pay with Google Pay / Apple Pay",
      recommended: "Recommended",
      payWithStars: "Pay with Telegram Stars",
      starsNote: "Pay with Stars in Telegram",
      starsOfficialPayment: "Official Telegram payment",
      starsRedirectNote: "You will be redirected to our Telegram bot to complete the payment with Stars",
      starsSecure: "Secure payment via Telegram Stars",
      continue: "Continue",
      totalAmount: "Total",
    },
    dashboard: {
      title: "Dashboard",
      subtitle: "Risk Intelligence Platform",
      checkTypes: {
        ip: "IP/GEO",
        wallet: "Crypto Wallet",
        email: "Email",
        phone: "Phone",
        domain: "Domain",
        url: "URL",
        cve: "CVE",
        hash: "Hash",
        username: "Username",
        bot: "Bot Token",
        card: "Card BIN",
        password: "Password",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
      riskLevels: {
        low: "Low",
        medium: "Medium",
        high: "High",
        critical: "Critical",
      },
      recentChecks: "Recent Checks",
      noChecks: "No checks yet",
      runCheck: "Run Check",
      analyzing: "Analyzing...",
      results: "Results",
      riskScore: "Risk Score",
      findings: "Findings",
      sources: "Sources",
      downloadPdf: "Download PDF",
      addToMonitor: "Add to Monitoring",
      newCheck: "New Check",
      selectModule: "Select Module",
      checkDescriptions: {
        ip: "IP address analysis via ip-api.com for geolocation, ISP provider identification, and VPN/Proxy service detection",
        wallet: "Cryptocurrency wallet analysis: address patterns, mixer service detection, support for ETH/BTC/TRX/SOL/LTC/XRP/DOGE and Bybit/Binance UID",
        email: "Email OSINT analysis: domain validation, disposable address detection, data breach checks",
        phone: "Phone number analysis: country code identification, carrier detection, format validation",
        domain: "Domain intelligence: TLD analysis, typosquatting attack detection, suspicious pattern identification",
        url: "URL scanning: protocol analysis, shortener service detection, phishing pattern detection",
        bot: "Telegram Bot Token verification: API validation, bot information, token security analysis",
        cve: "CVE vulnerability check via NVD NIST API: CVSS scoring, description, recommendations, CISA KEV catalog",
        hash: "MD5/SHA1/SHA256 file hash check for malware via MalwareBazaar, URLhaus, VirusTotal",
        username: "OSINT username search across platforms: GitHub, social media, forums",
        card: "Bank card BIN number validation: issuing bank, card type, country, and risk identification",
        password: "Password strength analysis: entropy calculation, breach database check via HIBP, pattern detection, crack time estimation",
        dns: "DNS records analysis: A, AAAA, MX, NS, TXT, SPF, DMARC, DNSSEC check via Google DNS",
        ssl: "SSL/TLS certificate analysis: validity, issuer verification, HSTS, SAN domains, algorithm check",
        mac: "MAC address lookup: OUI vendor identification, VM detection, multicast/unicast classification",
        exif: "EXIF metadata extraction from images: GPS coordinates, camera model, capture date/time, editing software detection",
        geoint: "Geolocation intelligence reference guide: visual markers for region identification — road signs, architecture, vegetation, landscape patterns",
      },
      checkShortDescs: {
        ip: "Geolocation, provider, blacklists",
        wallet: "Transactions, mixers, sanctions",
        email: "Data breaches, linked accounts",
        phone: "Carrier, region, spam rating",
        domain: "WHOIS, DNS, reputation",
        url: "Malware, phishing, redirects",
        bot: "Validity, permissions, security",
        cve: "Vulnerabilities, CVSS, recommendations",
        hash: "Malware, signatures, reputation",
        username: "Profiles, social media, leaks",
        card: "Bank, card type, country",
        password: "Strength, breaches, crack time",
        dns: "Records, SPF, DMARC, DNSSEC",
        ssl: "Certificate, issuer, HSTS",
        mac: "Vendor, device type, VM check",
        exif: "GPS, camera, date, software",
        geoint: "Regions, signs, architecture, flora",
      },
      services: {
        ip: {
          geolocation: "Geolocation",
          geolocationDesc: "Country, city, coordinates",
          ispInfo: "ISP Info",
          ispInfoDesc: "Provider, ASN, organization",
          proxyVpn: "Proxy/VPN",
          proxyVpnDesc: "Proxy and VPN detection",
          blacklists: "Blacklists",
          blacklistsDesc: "Spam list check",
        },
        wallet: {
          patternAnalysis: "Pattern Analysis",
          patternAnalysisDesc: "Address format analysis",
          mixerDetection: "Mixer Detection",
          mixerDetectionDesc: "Tornado Cash detection & more",
          multiChain: "Multi-Chain",
          multiChainDesc: "ETH, BTC, TRX, SOL, LTC, XRP, DOGE",
          exchangeUid: "Exchange UID",
          exchangeUidDesc: "Bybit, Binance UID check",
        },
        email: {
          domainCheck: "Domain Check",
          domainCheckDesc: "MX and domain validation",
          disposable: "Disposable",
          disposableDesc: "Temporary email detection",
          breachCheck: "Breach Check",
          breachCheckDesc: "Data breach verification",
          osintScan: "OSINT Scan",
          osintScanDesc: "Linked account search",
        },
        phone: {
          countryCode: "Country Code",
          countryCodeDesc: "Country identification by code",
          carrierId: "Carrier ID",
          carrierIdDesc: "Carrier identification",
          formatCheck: "Format Check",
          formatCheckDesc: "Number format validation",
          typeDetection: "Type Detection",
          typeDetectionDesc: "Mobile / landline",
        },
        domain: {
          tldAnalysis: "TLD Analysis",
          tldAnalysisDesc: "Domain zone analysis",
          typosquatting: "Typosquatting",
          typosquattingDesc: "Similar domain detection",
          patterns: "Patterns",
          patternsDesc: "Suspicious name patterns",
          reputation: "Reputation",
          reputationDesc: "Reputation check",
        },
        url: {
          protocol: "Protocol",
          protocolDesc: "HTTP/HTTPS protocol analysis",
          shorteners: "Shorteners",
          shortenersDesc: "bit.ly, t.co detection & more",
          phishing: "Phishing",
          phishingDesc: "Phishing URL detection",
          redirectScan: "Redirect Scan",
          redirectScanDesc: "Redirect analysis",
        },
        bot: {
          tokenVerify: "Token Verify",
          tokenVerifyDesc: "Token validity check",
          botInfo: "Bot Info",
          botInfoDesc: "Username, name, bot ID",
          permissions: "Permissions",
          permissionsDesc: "Group access rights",
          capabilities: "Capabilities",
          capabilitiesDesc: "Inline, WebApp, business",
        },
        cve: {
          nvdLookup: "NVD Lookup",
          nvdLookupDesc: "NVD NIST database search",
          cvssScore: "CVSS Score",
          cvssScoreDesc: "Criticality assessment",
          cisaKev: "CISA KEV",
          cisaKevDesc: "Active vulnerability catalog",
          recommendations: "Recommendations",
          recommendationsDesc: "Fix recommendations",
        },
        hash: {
          malwareBazaar: "MalwareBazaar",
          malwareBazaarDesc: "Malicious file database",
          urlhaus: "URLhaus",
          urlhausDesc: "URL association check",
          virusTotal: "VirusTotal",
          virusTotalDesc: "Multi-scanner antivirus",
          signatureMatch: "Signature Match",
          signatureMatchDesc: "Known signature search",
        },
        username: {
          githubProfile: "GitHub Profile",
          githubProfileDesc: "Profile and repositories",
          socialMedia: "Social Media",
          socialMediaDesc: "Social networks",
          forums: "Forums",
          forumsDesc: "Forums and communities",
          dataBreaches: "Data Breaches",
          dataBreachesDesc: "Data breach check",
        },
        card: {
          binLookup: "BIN Lookup",
          binLookupDesc: "BIN number information",
          bankInfo: "Bank Info",
          bankInfoDesc: "Card issuing bank",
          cardType: "Card Type",
          cardTypeDesc: "Debit/credit",
          country: "Country",
          countryDesc: "Issuing country",
        },
        password: {
          entropyCalc: "Entropy",
          entropyCalcDesc: "Bit strength calculation",
          breachCheck: "Breach Check",
          breachCheckDesc: "HIBP database lookup",
          patternDetect: "Patterns",
          patternDetectDesc: "Keyboard sequences, repeats",
          crackTime: "Crack Time",
          crackTimeDesc: "Online/offline estimation",
        },
        dns: {
          aRecords: "A/AAAA Records",
          aRecordsDesc: "IP address resolution",
          mxRecords: "MX Records",
          mxRecordsDesc: "Mail server configuration",
          spfDmarc: "SPF/DMARC",
          spfDmarcDesc: "Email authentication",
          dnssec: "DNSSEC",
          dnssecDesc: "DNS security extensions",
        },
        ssl: {
          certValidity: "Certificate",
          certValidityDesc: "Validity and expiry check",
          issuerCheck: "Issuer",
          issuerCheckDesc: "Certificate authority",
          hstsCheck: "HSTS",
          hstsCheckDesc: "Transport security policy",
          sanAnalysis: "SAN Domains",
          sanAnalysisDesc: "Subject alternative names",
        },
        mac: {
          ouiLookup: "OUI Lookup",
          ouiLookupDesc: "Manufacturer identifier",
          vendorId: "Vendor",
          vendorIdDesc: "Device manufacturer",
          vmDetect: "VM Detection",
          vmDetectDesc: "Virtual machine check",
          typeAnalysis: "Type",
          typeAnalysisDesc: "Unicast/multicast analysis",
        },
        exif: {
          gpsData: "GPS Data",
          gpsDataDesc: "Location coordinates",
          cameraInfo: "Camera Info",
          cameraInfoDesc: "Device model & settings",
          dateTime: "Date/Time",
          dateTimeDesc: "Original capture time",
          software: "Software",
          softwareDesc: "Editing software used",
        },
        geoint: {
          regionHints: "Region Hints",
          regionHintsDesc: "Location identification",
          roadSigns: "Road Signs",
          roadSignsDesc: "Sign type analysis",
          architecture: "Architecture",
          architectureDesc: "Building style patterns",
          vegetation: "Vegetation",
          vegetationDesc: "Flora & landscape analysis",
        },
      },
      bulkMode: "Bulk Mode",
      singleMode: "Single Mode",
      bulkPlaceholder: "Enter values (one per line, max 20)",
      bulkMax: "Maximum 20 values at once",
      bulkComplete: "Bulk check completed",
      bulkChecked: "Checked {count} objects",
      limitReachedTitle: "Limit reached",
      limitReachedDesc: "Your free requests have expired. Choose a plan to continue.",
      enterValueError: "Enter a value to check",
      checkError: "Failed to perform the check",
      resultCopied: "Copied!",
      resultCopiedDesc: "Check result copied to clipboard",
      copyFailed: "Failed to copy",
      requestSent: "Request sent!",
      requestSentDesc: "Request #{id} created. Await administrator confirmation.",
      enterTxHash: "Enter transaction TX Hash",
      paymentAddress: "Payment address (TRC20 USDT)",
      txHashLabel: "TX Hash",
      txHashPlaceholder: "Enter transaction TX Hash...",
      submitRequestBtn: "Submit request",
      requestWillBeSent: "The request will be sent to the administrator in Telegram for confirmation",
      keyboardShortcuts: "Keyboard Shortcuts",
      requestsRemaining: "Requests remaining",
      statistics: "Statistics",
      checks: "Checks",
      checksToday: "Today",
      threats: "Threats",
      recentChecksLabel: "Recent checks",
      systemLoading: "Loading system...",
      systemActive: "System active",
      checksRemaining: "Checks remaining",
      whatIsAnalyzed: "What is analyzed",
      checkProgress: "Check progress...",
      scanInProgress: "Scanning in progress...",
      bulkScan: "Bulk Scan",
      scan: "Scan",
      profile: "Profile",
      subscription: "Subscription",
      quickActions: "Quick Actions",
      repeatLastChecks: "Repeat last checks with one click",
      all: "All",
      enabled: "Enabled",
      disabled: "Disabled",
      values: "values",
      securityScanner: "Security Scanner",
      selectTypeAndEnter: "Select check type and enter data for analysis",
      online: "Online",
      botSyncOk: "Bot sync OK",
      checkPlaceholders: {
        ip: "8.8.8.8",
        wallet: "0x1234...abcd",
        email: "user@example.com",
        phone: "+380501234567",
        domain: "example.com",
        url: "https://example.com/path",
        bot: "123456789:ABC-DEF...",
        cve: "CVE-2024-1234",
        hash: "d41d8cd98f00b204e9800998ecf8427e",
        username: "johndoe",
        card: "411111",
        password: "MyP@ssw0rd!",
        dns: "example.com",
        ssl: "example.com",
        mac: "AA:BB:CC:DD:EE:FF",
        exif: "Upload photo",
        geoint: "Select region",
      },
      checkLabels: {
        ip: "IP/GEO",
        wallet: "Crypto Wallet",
        email: "Email OSINT",
        phone: "Phone Lookup",
        domain: "Domain Intel",
        url: "URL Scanner",
        bot: "Bot Token",
        cve: "CVE Scan",
        hash: "Hash Check",
        username: "Username OSINT",
        card: "Card BIN",
        password: "Password Check",
        dns: "DNS Lookup",
        ssl: "SSL/TLS Check",
        mac: "MAC Lookup",
        exif: "EXIF Analysis",
        geoint: "GEOINT",
      },
    },
    account: {
      title: "Account",
      profile: "Profile",
      settings: "Settings",
      telegramId: "Telegram ID",
      username: "Username",
      tier: "Tier",
      requestsLeft: "Requests Left",
      streak: "Streak",
      streakDays: "Days in a row",
      language: "Language",
      notifications: "Notifications",
      sessions: "Sessions",
      security: "Security",
      syncInfo: "This profile is synced between bot and website",
      editProfile: "Edit Profile",
      changePassword: "Change Password",
      totalChecks: "Total Checks",
      activeMonitors: "Active Monitors",
      achievements: "Achievements",
      mostUsedTypes: "Most Used Types",
      emailNotifications: "Email notifications",
      emailNotificationsDesc: "To email",
      telegramNotifications: "Telegram",
      telegramNotificationsDesc: "Messages",
      threatAlerts: "Threats",
      threatAlertsDesc: "Instant alerts",
      updateNotifications: "Updates",
      updateNotificationsDesc: "New features",
      activeSessions: "Active Sessions",
      currentSession: "Current Session",
      lastActive: "Last Active",
      riskHunter: "Risk Hunter",
      riskHunterDesc: "10 checks",
      scamSlayer: "Scam Slayer",
      scamSlayerDesc: "50 checks",
      streakMaster: "Streak Master",
      streakMasterDesc: "7 days in a row",
      referralKing: "Referral King",
      referralKingDesc: "5 referrals",
      completed: "Done",
      interfaceLanguage: "Interface language",
      chooseLanguage: "Choose a convenient language",
      apiKey: "API key",
      forIntegration: "For integration",
      upgradeForApi: "Upgrade for API",
      apiAvailable: "API available",
      copyKey: "Copy",
      keyCopied: "Copied!",
      regenerateKey: "Regenerate",
      apiKeyDesc: "Use this key to access the DARKSHARE API",
      subscriptionTitle: "Subscription",
      currentPlan: "Current plan",
      basicPlan: "Basic plan",
      professionalPlan: "Professional plan",
      corporatePlan: "Corporate plan",
      upgradePlan: "Upgrade plan",
      requests: "Requests",
      remaining: "Remaining",
      lastLogin: "Last login",
      sessionsManage: "Sessions",
      manage: "Manage",
      referrals: "Referrals",
      top: "Top",
      ref: "Ref",
      sessionDeleted: "Session terminated",
      sessionDeleteError: "Failed to terminate session",
      settingsSaved: "Settings saved",
      settingsSaveError: "Error saving settings",
      apiKeyRegenerated: "API key regenerated",
      apiKeyRegenerateError: "Error regenerating key",
      active: "Active",
      connected: "Connected",
      deleteAllSessions: "Delete all other sessions",
      allSessionsDeleted: "All other sessions deleted",
      allSessionsDeleteError: "Error deleting sessions",
      twoFactorAuth: "Two-Factor Authentication",
      twoFactorDesc: "Add extra security to your account with TOTP",
      twoFactorEnabled: "2FA Enabled",
      twoFactorDisabled: "2FA Disabled",
      twoFactorSetup: "Set Up 2FA",
      twoFactorScanQR: "Scan the QR code with your authenticator app",
      twoFactorManualKey: "Or enter this key manually",
      twoFactorEnterCode: "Enter verification code",
      twoFactorVerify: "Verify & Enable",
      twoFactorDisable: "Disable 2FA",
      twoFactorEnable: "Enable 2FA",
      twoFactorSuccess: "Two-factor authentication enabled",
      twoFactorDisableSuccess: "Two-factor authentication disabled",
      twoFactorError: "Failed to set up 2FA",
      twoFactorInvalidCode: "Invalid verification code",
      twoFactorRequired: "Two-factor authentication required",
      twoFactorLoginDesc: "Enter the code from your authenticator app",
      activityHeatmap: "Activity Heatmap",
      activityLast30Days: "Last 30 days",
      noActivity: "No activity",
      scans: "scans",
      securityLevel: "Security Level",
      levelBeginner: "Beginner",
      levelAnalyst: "Analyst",
      levelExpert: "Expert",
      levelElite: "Elite",
      pushNotifications: "Push Notifications",
      pushNotificationsDesc: "Receive browser push notifications for alerts",
      pushEnabled: "Push notifications enabled",
      pushDisabled: "Push notifications disabled",
      pushNotSupported: "Push notifications not supported in this browser",
      pushPermissionDenied: "Notification permission denied",
      appInfo: "App Info",
      appVersion: "Version",
      cacheSize: "Cache Size",
      lastSync: "Last Sync",
      calculating: "Calculating...",
    },
    landing: {
      hero: {
        badge: "{N}+ live OSINT sources · 14 leak databases · no signup",
        title: "Been hacked? Is it a scam?",
        titleHighlight: "Find out in seconds.",
        description: "Drop in an email, phone, username, wallet, domain or IP and get a 0–100 risk score in seconds across {N}+ OSINT sources and 14 leak databases. No account, no fluff — real findings.",
      },
      features: {
        title: "Features",
        protection: "Full Protection",
        modules: "10 Modules",
        modulesDesc: "IP, Wallet, Email, Phone, Domain, URL, CVE, Hash, Username, Bot",
        instant: "Instant Check",
        realTimeAnalysis: "Real-time threat analysis",
        resultInSeconds: "Result in seconds",
      },
      stats: {
        users: "Users",
        monitors: "Monitors",
        threats: "Threats",
        today: "Today",
      },
      cta: {
        webDashboard: "Web Dashboard",
        telegramBot: "Telegram Bot",
        getStarted: "Get Started",
        freeStart: "Start Free",
        apiIntegration: "API Integration",
      },
      activity: "Live Activity",
      topHunters: "Top Hunters",
      realtime: "Realtime",
      trusted: "Trusted by professionals",
      todayDetected: {
        title: "Detected Today",
        walletsHighRisk: "wallets with high risk",
        domainsComplaints: "domains with complaints",
        phonesMatches: "phones with repeated matches",
        cta: "Check before transfer",
      },
      whenToUse: {
        badge: "When to Use",
        title: "Check Before You Act",
        subtitle: "Use DARKSHARE in key moments to protect yourself from fraud and financial losses",
        cryptoTitle: "Before Crypto Transfer",
        cryptoDesc: "Check the recipient's wallet for links to mixers, sanctions lists, and suspicious activity before sending crypto",
        telegramTitle: "Before Telegram Purchase",
        telegramDesc: "Verify the seller's account, phone, and domain before paying for goods or services via Telegram",
        investTitle: "Before Investments",
        investDesc: "Analyze the project's domain, team wallets, and emails to detect potential scam or pyramid scheme",
        partnerTitle: "Before New Partnership",
        partnerDesc: "Run a comprehensive check on a new partner's company domain, email, and digital footprint before signing a deal",
      },
    },
    monitoring: {
      title: "Monitoring",
      activeMonitors: "Active Monitors",
      addMonitor: "Add Monitor",
      noMonitors: "No active monitors",
      noMonitorsHint: "Add an object to track changes",
      lastCheck: "Last Check",
      status: {
        active: "Active",
        paused: "Paused",
      },
      alertsThisWeek: "Alerts this week",
      lastAlert: "Last Alert",
      delete: "Delete",
      howItWorks: "How does monitoring work?",
      learnAbout: "Learn about the features",
      riskTrendUp: "Increased",
      riskTrendDown: "Decreased",
      riskTrendStable: "Stable",
      totalMonitors: "Active monitors",
      alertsTotal: "Alerts this week",
      lastAlertLabel: "Last alert",
      addNewMonitor: "Add new monitor",
      addObjectPlaceholder: "Enter value...",
      selectType: "Select type",
      addButton: "Add",
      monitorCreated: "Monitor created",
      monitorCreatedDesc: "Object added to monitoring",
      monitorError: "Error",
      monitorErrorDesc: "Failed to create monitor",
      deleted: "Deleted",
      deletedDesc: "Monitor deleted",
      enterValueError: "Enter a value for monitoring",
      monitoring247: "Automatic checks",
      monitoring247Desc: "The system automatically checks added objects every 5 minutes for risk level changes.",
      instantAlerts: "Instant notifications",
      instantAlertsDesc: "When the risk level changes, you will receive a notification in Telegram and by email.",
      riskTracking: "Trend tracking",
      riskTrackingDesc: "Track how the risk level of objects changes over time for decision making.",
      dataSecurity: "Data security",
      dataSecurityDesc: "All monitoring data is stored encrypted and inaccessible to third parties.",
      typeIp: "IP Address",
      typeWallet: "Wallet",
      typeEmail: "Email",
      typePhone: "Phone",
      typeDomain: "Domain",
      typeUrl: "URL",
      typeBot: "Telegram Bot",
      typeCve: "CVE",
      typeHash: "File Hash",
      typeUsername: "Username",
      typeCard: "Card BIN",
      typePassword: "Password",
      typeDns: "DNS Record",
      typeSsl: "SSL Cert",
      typeMac: "MAC Address",
    },
    history: {
      title: "History",
      noHistory: "No history yet",
      filter: "Filter",
      all: "All",
      today: "Today",
      thisWeek: "This week",
      thisMonth: "This month",
      exportCsv: "Export CSV",
      exportJson: "Export JSON",
      viewReport: "View Report",
      totalChecks: "Total checks",
      thisWeekChecks: "This week",
      criticalRisks: "Critical risks",
      pdfDownloaded: "PDF downloaded",
      searchPlaceholder: "Search by target...",
      allTime: "All time",
      loadingHistory: "Loading history...",
      nothingFound: "Nothing found",
      changeFilters: "Try changing filters or search query",
      clearFilters: "Clear filters",
      emptyHistory: "History is empty",
      emptyHistoryHint: "Run your first check to see results here",
      startChecking: "Start checking",
      showingResults: "Showing {filtered} of {total} records",
      newCheck: "New check",
      copied: "Copied",
      copiedDesc: "Target copied to clipboard",
      copyError: "Failed to copy",
      riskAll: "All",
      riskLow: "Low",
      riskMedium: "Medium",
      riskHigh: "High",
      riskCritical: "Critical",
    },
    referral: {
      title: "Referral Program",
      yourCode: "Your Code",
      yourLink: "Your Link",
      referralsCount: "Referrals",
      earnings: "Earnings",
      invite: "Invite friends and earn bonuses!",
      howItWorks: "How it works",
      copyLink: "Copy link",
      shareWith: "Share with",
      rewards: "Rewards",
      pending: "Pending",
      shareMessage: "Join DARKSHARE - the best OSINT service! Use my code {code} for bonuses!",
      codeCopied: "Copied!",
      codeCopiedDesc: "Referral code copied to clipboard",
      linkCopied: "Copied!",
      linkCopiedDesc: "Referral link copied to clipboard",
      copyErrorTitle: "Copy error",
      copyErrorDesc: "Failed to copy. Try again.",
      totalReferrals: "Invited",
      totalBonus: "Earned",
      pendingBonusLabel: "Pending",
      earnedRequests: "requests",
      starterBonus: "+5 requests",
      activeBonus: "+10 requests + 5% discount",
      ambassadorBonus: "+30 requests + 10% discount",
      eliteBonus: "Unlimited requests + 20% discount",
      noReferrals: "No referrals yet",
      inviteFriendsHint: "Share your referral code with friends and get bonuses for each invited user",
      yourReferrals: "Invited users",
      joined: "Joined",
      referralLink: "Referral link",
      referralProgram: "Referral program",
      inviteFriendsDesc: "Invite friends and get bonuses",
      yourRefCode: "Your referral code",
      rewardLevels: "Reward levels",
      current: "Current",
      bonus: "Bonus",
      waiting: "Waiting",
      referralsLabel: "referrals",
      howItWorksTitle: "How does it work?",
      step1: "Share your referral code or link with friends",
      step2: "When a friend registers with your code, they get +5 free requests",
      step3: "You get +3 requests for each invited user",
      step4: "Reach new levels for bigger bonuses and discounts",
      invitedUsers: "Invited users",
      copied: "Copied",
      copyBtn: "Copy",
      reversh: {
        title: "Reversh Partnership Program",
        description: "Earn up to 70% from attracted clients",
        name: "Your name",
        phone: "Phone number",
        email: "Email",
        method: "How do you plan to attract clients?",
        volume: "Expected monthly volume",
        submit: "Submit Application",
        success: "Application submitted!",
        successDesc: "Our team will contact you soon",
      },
    },
    time: {
      justNow: "just now",
      minutesAgo: "min ago",
      hoursAgo: "h ago",
      daysAgo: "d ago",
      waiting: "Waiting",
    },
    errors: {
      networkError: "Network error. Please try again.",
      unauthorized: "Please sign in to continue.",
      notFound: "Not found",
      serverError: "Server error. Please try again later.",
      invalidInput: "Invalid input",
      limitReached: "Daily free-scan limit reached. Sign in for more.",
      detectFormat: "Could not detect the format. Enter an email, phone, username, domain, IP or wallet.",
      parseResponse: "Could not parse server response.",
      quickCheckFailed: "Scan failed. Please try again.",
    },
    footer: {
      description: "Professional platform for OSINT intelligence and cyber threat analysis. Secure and ethical open-source data collection.",
      legal: "Legal",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      contact: "Contact",
      disclaimer: "Legal Disclaimer",
      disclaimerText: "DARKSHARE provides OSINT tools solely for legitimate cybersecurity purposes. Users are responsible for compliance with local laws. We collect only publicly available information.",
      allRightsReserved: "All rights reserved.",
      terms: "Terms",
      privacy: "Privacy",
      systemsOnline: "Systems Online",
    },
    mobile: {
      home: "Home",
      checks: "Checks",
      checksToday: "Today",
      history: "History",
      monitoring: "Monitoring",
      referrals: "Referrals",
      profile: "Profile",
      pricing: "Pricing",
      signInTelegram: "Sign In with Telegram",
      telegramBot: "Telegram Bot",
      logout: "Logout",
    },
    threatFeed: {
      title: "Live Threat Feed",
      subtitle: "Real-time CVEs and cyber threats",
      autoRefresh: "Auto-refresh every 5 min",
      threatsCount: "threats",
      typeCve: "CVE",
      typeMalware: "Malware",
      typePhishing: "Phishing",
      typeBotnet: "Botnet",
      typeRansomware: "Ransomware",
      typeApt: "APT",
    },
    support: {
      title: "Contact Support",
      subtitle: "Have a question or need help? Send us a message and we'll get back to you.",
      contactInfo: "Contact Information",
      email: "Support Email",
      formTitle: "Send a Request",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      contactLabel: "Phone / Telegram / Email",
      contactPlaceholder: "How can we reach you?",
      messageLabel: "Message",
      messagePlaceholder: "Describe your issue or question...",
      sent: "Request Sent",
      sentDesc: "Our team will review your request and get back to you shortly.",
    },
    chat: {
      title: "Community Chat",
      subtitle: "Discuss security risks with other users",
      empty: "No messages yet. Start the conversation!",
      placeholder: "Type a message...",
    },
  },
  uk: {
    nav: {
      dashboard: "Дашборд",
      history: "Історія",
      monitoring: "Моніторинг",
      referral: "Реферали",
      pricing: "Тарифи",
      account: "Акаунт",
      support: "Підтримка",
      apiDocs: "API Документація",
      teams: "Команди",
      widget: "Віджет",
      chat: "Чат",
      guide: "Інструкція",
      exif: "EXIF Метадані",
      geoint: "GEOINT",
      vpn: "VPN",
    },
    common: {
      loading: "Завантаження...",
      error: "Помилка",
      success: "Успіх",
      cancel: "Скасувати",
      back: "Назад",
      submit: "Надіслати",
      save: "Зберегти",
      delete: "Видалити",
      search: "Пошук",
      close: "Закрити",
      copy: "Копіювати",
      copied: "Скопійовано!",
      viewAll: "Переглянути все",
      learnMore: "Дізнатися більше",
      comingSoon: "Незабаром",
      or: "або",
    },
    auth: {
      login: "Увійти",
      logout: "Вийти",
      welcome: "Ласкаво просимо",
      signIn: "Увійти",
      signInWith: "Увійти через",
      signInTelegram: "Увійти через Telegram",
      signInGoogle: "Увійти через Google",
      noAccount: "Немає акаунту?",
      createAccount: "Створити акаунт",
      loginTitle: "Вхід в акаунт",
      loginSubtitle: "Авторизуйтесь через Telegram для доступу",
      protectFrom: "Захистіть себе від",
      cyberThreats: "кіберзагроз",
      loginSuccess: "Вхід успішний",
      loginError: "Помилка входу",
      loginDescription: "Увійдіть до панелі безпеки",
      riskPlatform: "Платформа розвідки ризиків",
      initSecure: "Ініціалізація захищеного з'єднання...",
      telegramFailed: "Помилка авторизації Telegram",
    },
    pricing: {
      title: "Тарифні плани",
      subtitle: "Обирай план, що підходить саме тобі",
      plans: "Плани",
      features: "Функції",
      subscribe: "Підписатися",
      free: "Безкоштовний",
      pro: "Pro ($10)",
      enterprise: `Enterprise (${monthlyPlanUsd("ENTERPRISE")})`,
      monthly: "Щомісяця",
      yearly: "Щорічно",
      popular: "Найпопулярніший",
      savePercent: "Економія 20%",
      currentPlan: "Поточний план",
      upgrade: "Оновити",
      requestsPerDay: "Запитів/день",
      unlimitedRequests: "Необмежені запити",
      allModules: "Всі модулі",
      prioritySupport: "Пріоритетна підтримка",
      apiAccess: "Доступ до API",
      customIntegrations: "Індивідуальні інтеграції",
      paymentUSDT: "Оплата криптовалютою",
      forBeginners: "Для початківців",
      forProfessionals: "Для професіоналів",
      forTeams: "Для команд та бізнесу",
      perMonth: "/місяць",
      perYear: "/рік",
      startFree: "Почати безкоштовно",
      payAmount: "Оплатити",
      submitApplication: "Подати заявку на",
      applicationSent: "Заявку подано!",
      applicationSentDesc: "Адміністратор перевірить вашу оплату найближчим часом",
      paymentNote: "Оплата криптовалютою. Заявка буде відправлена адміністратору для підтвердження.",
      tronNetwork: "TRON Network",
      instantProcessing: "Миттєва обробка",
      selectNetwork: "Оберіть мережу",
      tonDiscount: "Знижка TON",
      yearlySubscription: "Річна підписка",
      monthlySubscription: "Місячна підписка",
      addressCopied: "Скопійовано!",
      addressCopiedDesc: "Адресу гаманця скопійовано в буфер обміну",
      copyError: "Помилка",
      copyErrorDesc: "Не вдалося скопіювати адресу",
      enterTxHash: "Введіть TX Hash транзакції",
      txHashOptional: "TX Hash (опціонально)",
      txHashPlaceholder: "Введіть TX Hash транзакції...",
      planLabel: "План",
      checksPerDay15: `${PLAN_DAILY_CHECKS.FREE} перевірка на день + ${SIGNUP_BONUS_CHECKS} бонусних при реєстрації`,
      basicAnalysis: "Базовий аналіз ризиків",
      telegramBotAccess: "Telegram бот доступ",
      checkHistory: "Історія перевірок",
      checksPerDay100: `${PLAN_DAILY_CHECKS.PRO} перевірок на день`,
      aiAnalysis: "Розширений аналіз з AI",
      pdfReports: "PDF звіти з QR-кодом",
      realTimeMonitoring: "Реальний моніторинг",
      apiBeta: "API доступ (бета)",
      unlimitedChecks: "Необмежені перевірки",
      fullApiAccess: "Повний API доступ",
      support247: "Виділена підтримка 24/7",
      customReports: "Кастомні звіти",
      whiteLabelIntegration: "White-label інтеграція",
      slaGuarantees: "SLA гарантії",
      teamAccess: "Командний доступ",
      forGroups: "Для спільних команд",
      newLabel: "Нове",
      groupsAllEnterprise: "Всі функції Enterprise включено",
      groupsTeamMembers: "До 10 учасників команди",
      groupsSharedReports: "Спільна бібліотека звітів",
      groupsTeamDashboard: "Командна аналітика",
      groupsRoleManagement: "Контроль доступу за ролями",
      groupsCentralBilling: "Централізована оплата",
      groupsActivityLog: "Журнал активності команди",
      promoCode: "Промокод",
      promoApplied: "Промокод застосовано!",
      cryptoPayOpened: "Crypto Pay відкрито",
      cryptoPayDesc: "Завершіть оплату в CryptoBot. Ваш тариф активується автоматично.",
      promoInvalid: "Недійсний промокод",
      promoAppliedLabel: "знижку застосовано",
      apply: "Застосувати",
      uploadScreenshot: "Завантажити скріншот оплати",
      chooseFile: "Обрати файл...",
      timerExpired: "Сесія завершилась",
      timerExpiredDesc: "Будь ласка, відкрийте вікно оплати знову",
      enterTxOrScreenshot: "Введіть TX Hash або завантажте скріншот",
      expired: "Закінчився",
      selectPaymentMethod: "Оберіть спосіб оплати",
      cardPaymentDesc: "Оплата будь-якою картою Visa/Mastercard. Сума в гривнях, ваш банк конвертує автоматично.",
      bankConversionNote: "Сума вказана в українських гривнях (UAH). Ваш банк автоматично конвертує з вашої валюти за поточним курсом.",
      payWithGooglePay: "Оплатити через Google Pay",
      payWithApplePay: "Оплатити через Apple Pay",
      payWithCryptoPay: "Оплатити через Crypto Pay",
      cryptoPayNote: "Оплата будь-якою криптовалютою через Telegram @CryptoBot",
      cryptoPaySecure: "Безпечна оплата через Telegram CryptoBot",
      payWithCard: "Оплатити через Google Pay / Apple Pay",
      recommended: "Рекомендовано",
      payWithStars: "Оплатити Telegram Stars",
      starsNote: "Оплата зірками в Telegram",
      starsOfficialPayment: "Офіційна оплата Telegram",
      starsRedirectNote: "Вас буде перенаправлено в наш Telegram бот для оплати зірками",
      starsSecure: "Безпечна оплата через Telegram Stars",
      continue: "Продовжити",
      totalAmount: "Разом",
    },
    dashboard: {
      title: "Дашборд",
      subtitle: "Платформа аналізу ризиків",
      checkTypes: {
        ip: "IP/GEO",
        wallet: "Крипто-гаманець",
        email: "Email",
        phone: "Телефон",
        domain: "Домен",
        url: "URL",
        cve: "CVE",
        hash: "Hash",
        username: "Username",
        bot: "Bot Token",
        card: "Card BIN",
        password: "Пароль",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
      riskLevels: {
        low: "Низький",
        medium: "Середній",
        high: "Високий",
        critical: "Критичний",
      },
      recentChecks: "Останні перевірки",
      noChecks: "Ще немає перевірок",
      runCheck: "Запустити перевірку",
      analyzing: "Аналіз...",
      results: "Результати",
      riskScore: "Рівень ризику",
      findings: "Знахідки",
      sources: "Джерела",
      downloadPdf: "Завантажити PDF",
      addToMonitor: "Додати до моніторингу",
      newCheck: "Нова перевірка",
      selectModule: "Обрати модуль",
      checkDescriptions: {
        ip: "Аналіз IP-адреси через ip-api.com для визначення геолокації, ISP провайдера та виявлення VPN/Proxy сервісів",
        wallet: "Аналіз криптовалютних гаманців: патерни адрес, виявлення mixer-сервісів, підтримка ETH/BTC/TRX/SOL/LTC/XRP/DOGE та Bybit/Binance UID",
        email: "OSINT-аналіз email: валідація домену, виявлення disposable-адрес, перевірка на витоки даних (breaches)",
        phone: "Аналіз телефонних номерів: визначення коду країни, ідентифікація оператора зв'язку, валідація формату",
        domain: "Інтелект по домену: аналіз TLD, виявлення typosquatting-атак, пошук підозрілих патернів у назві",
        url: "Сканування URL: аналіз протоколу, виявлення shortener-сервісів, детекція фішингових патернів",
        bot: "Перевірка Telegram Bot Token: валідація через API, інформація про бота, аналіз можливостей та безпеки токену",
        cve: "Перевірка CVE вразливостей через NVD NIST API: CVSS скоринг, опис, рекомендації, CISA KEV каталог",
        hash: "Перевірка MD5/SHA1/SHA256 хешів файлів на malware через MalwareBazaar, URLhaus, VirusTotal",
        username: "OSINT пошук по username на різних платформах: GitHub, соціальні мережі, форуми",
        card: "Валідація BIN номера банківської картки: виявлення банку-емітента, типу картки, країни та можливих ризиків",
        password: "Аналіз стійкості пароля: обчислення ентропії, перевірка через HIBP, детекція патернів, оцінка часу злому",
        dns: "Аналіз DNS записів: A, AAAA, MX, NS, TXT, SPF, DMARC, перевірка DNSSEC через Google DNS",
        ssl: "Аналіз SSL/TLS сертифіката: валідність, перевірка видавця, HSTS, SAN домени, алгоритм",
        mac: "Пошук MAC-адреси: OUI ідентифікація виробника, виявлення VM, класифікація unicast/multicast",
        exif: "Витяг EXIF метаданих з зображень: GPS координати, модель камери, дата/час зйомки, виявлення програм обробки",
        geoint: "Довідник геолокаційної розвідки: візуальні маркери для визначення регіону — дорожні знаки, архітектура, рослинність, ландшафт",
      },
      checkShortDescs: {
        ip: "Геолокація, провайдер, чорні списки",
        wallet: "Транзакції, mixers, санкції",
        email: "Витоки даних, пов'язані акаунти",
        phone: "Оператор, регіон, спам-рейтинг",
        domain: "WHOIS, DNS, репутація",
        url: "Malware, фішинг, редиректи",
        bot: "Валідність, права, безпека",
        cve: "Вразливості, CVSS, рекомендації",
        hash: "Malware, сигнатури, репутація",
        username: "Профілі, соцмережі, витоки",
        card: "Банк, тип картки, країна",
        password: "Стійкість, витоки, час злому",
        dns: "Записи, SPF, DMARC, DNSSEC",
        ssl: "Сертифікат, видавець, HSTS",
        mac: "Виробник, тип пристрою, VM",
        exif: "GPS, камера, дата, софт",
        geoint: "Регіони, знаки, архітектура, флора",
      },
      services: {
        ip: {
          geolocation: "Геолокація",
          geolocationDesc: "Країна, місто, координати",
          ispInfo: "ISP Info",
          ispInfoDesc: "Провайдер, ASN, організація",
          proxyVpn: "Proxy/VPN",
          proxyVpnDesc: "Виявлення проксі та VPN",
          blacklists: "Чорні списки",
          blacklistsDesc: "Перевірка спам-листів",
        },
        wallet: {
          patternAnalysis: "Аналіз патернів",
          patternAnalysisDesc: "Аналіз формату адреси",
          mixerDetection: "Виявлення міксерів",
          mixerDetectionDesc: "Виявлення Tornado Cash та ін.",
          multiChain: "Multi-Chain",
          multiChainDesc: "ETH, BTC, TRX, SOL, LTC, XRP, DOGE",
          exchangeUid: "UID біржі",
          exchangeUidDesc: "Bybit, Binance UID перевірка",
        },
        email: {
          domainCheck: "Перевірка домену",
          domainCheckDesc: "Валідація MX та домену",
          disposable: "Одноразові",
          disposableDesc: "Виявлення тимчасових email",
          breachCheck: "Витоки даних",
          breachCheckDesc: "Перевірка на витоки даних",
          osintScan: "OSINT сканер",
          osintScanDesc: "Пошук пов'язаних акаунтів",
        },
        phone: {
          countryCode: "Код країни",
          countryCodeDesc: "Визначення країни за кодом",
          carrierId: "Оператор",
          carrierIdDesc: "Ідентифікація оператора",
          formatCheck: "Формат",
          formatCheckDesc: "Валідація формату номера",
          typeDetection: "Тип лінії",
          typeDetectionDesc: "Мобільний / стаціонарний",
        },
        domain: {
          tldAnalysis: "TLD Analysis",
          tldAnalysisDesc: "Аналіз доменної зони",
          typosquatting: "Тайпсквотинг",
          typosquattingDesc: "Виявлення схожих доменів",
          patterns: "Патерни",
          patternsDesc: "Підозрілі патерни в назві",
          reputation: "Репутація",
          reputationDesc: "Перевірка репутації",
        },
        url: {
          protocol: "Протокол",
          protocolDesc: "Аналіз HTTP/HTTPS протоколу",
          shorteners: "Скорочувачі",
          shortenersDesc: "Виявлення bit.ly, t.co та ін.",
          phishing: "Фішинг",
          phishingDesc: "Детекція фішингових URL",
          redirectScan: "Редиректи",
          redirectScanDesc: "Аналіз редиректів",
        },
        bot: {
          tokenVerify: "Перевірка токена",
          tokenVerifyDesc: "Перевірка валідності токену",
          botInfo: "Інфо бота",
          botInfoDesc: "Username, ім'я, ID бота",
          permissions: "Дозволи",
          permissionsDesc: "Права доступу до груп",
          capabilities: "Можливості",
          capabilitiesDesc: "Inline, WebApp, бізнес",
        },
        cve: {
          nvdLookup: "NVD Lookup",
          nvdLookupDesc: "Пошук в базі NVD NIST",
          cvssScore: "CVSS Score",
          cvssScoreDesc: "Оцінка критичності",
          cisaKev: "CISA KEV",
          cisaKevDesc: "Каталог активних вразливостей",
          recommendations: "Рекомендації",
          recommendationsDesc: "Рекомендації щодо виправлення",
        },
        hash: {
          malwareBazaar: "MalwareBazaar",
          malwareBazaarDesc: "База шкідливих файлів",
          urlhaus: "URLhaus",
          urlhausDesc: "Перевірка URL-асоціацій",
          virusTotal: "VirusTotal",
          virusTotalDesc: "Мультисканер антивірусів",
          signatureMatch: "Збіг сигнатур",
          signatureMatchDesc: "Пошук відомих сигнатур",
        },
        username: {
          githubProfile: "Профіль GitHub",
          githubProfileDesc: "Профіль та репозиторії",
          socialMedia: "Соцмережі",
          socialMediaDesc: "Соціальні мережі",
          forums: "Форуми",
          forumsDesc: "Форуми та спільноти",
          dataBreaches: "Витоки даних",
          dataBreachesDesc: "Перевірка витоків даних",
        },
        card: {
          binLookup: "BIN Lookup",
          binLookupDesc: "Інформація про BIN номер",
          bankInfo: "Інфо банку",
          bankInfoDesc: "Банк-емітент картки",
          cardType: "Тип картки",
          cardTypeDesc: "Дебетова/кредитна",
          country: "Country",
          countryDesc: "Країна випуску",
        },
        password: {
          entropyCalc: "Ентропія",
          entropyCalcDesc: "Обчислення бітової стійкості",
          breachCheck: "Перевірка витоків",
          breachCheckDesc: "Пошук в базі HIBP",
          patternDetect: "Патерни",
          patternDetectDesc: "Клавіатурні послідовності",
          crackTime: "Час злому",
          crackTimeDesc: "Оцінка online/offline",
        },
        dns: {
          aRecords: "A/AAAA записи",
          aRecordsDesc: "Резолюція IP-адрес",
          mxRecords: "MX записи",
          mxRecordsDesc: "Конфігурація поштових серверів",
          spfDmarc: "SPF/DMARC",
          spfDmarcDesc: "Автентифікація пошти",
          dnssec: "DNSSEC",
          dnssecDesc: "Розширення безпеки DNS",
        },
        ssl: {
          certValidity: "Сертифікат",
          certValidityDesc: "Перевірка валідності",
          issuerCheck: "Видавець",
          issuerCheckDesc: "Центр сертифікації",
          hstsCheck: "HSTS",
          hstsCheckDesc: "Політика транспортної безпеки",
          sanAnalysis: "SAN домени",
          sanAnalysisDesc: "Альтернативні імена",
        },
        mac: {
          ouiLookup: "OUI пошук",
          ouiLookupDesc: "Ідентифікатор виробника",
          vendorId: "Виробник",
          vendorIdDesc: "Виробник пристрою",
          vmDetect: "VM виявлення",
          vmDetectDesc: "Перевірка віртуальної машини",
          typeAnalysis: "Тип",
          typeAnalysisDesc: "Аналіз unicast/multicast",
        },
        exif: {
          gpsData: "GPS дані",
          gpsDataDesc: "Координати місцезнаходження",
          cameraInfo: "Камера",
          cameraInfoDesc: "Модель та параметри",
          dateTime: "Дата/Час",
          dateTimeDesc: "Час зйомки",
          software: "Софт",
          softwareDesc: "Програма обробки",
        },
        geoint: {
          regionHints: "Підказки регіону",
          regionHintsDesc: "Визначення місця",
          roadSigns: "Дорожні знаки",
          roadSignsDesc: "Аналіз типів знаків",
          architecture: "Архітектура",
          architectureDesc: "Стиль будівель",
          vegetation: "Рослинність",
          vegetationDesc: "Флора та ландшафт",
        },
      },
      bulkMode: "Масова перевірка",
      singleMode: "Одиночний режим",
      bulkPlaceholder: "Введіть значення (по одному на рядок, макс. 20)",
      bulkMax: "Максимум 20 значень за один раз",
      bulkComplete: "Bulk перевірка завершена",
      bulkChecked: "Перевірено {count} об'єктів",
      limitReachedTitle: "Ліміт вичерпано",
      limitReachedDesc: "Ваші безкоштовні запити закінчились. Оберіть тарифний план для продовження.",
      enterValueError: "Введіть значення для перевірки",
      checkError: "Не вдалося виконати перевірку",
      resultCopied: "Скопійовано!",
      resultCopiedDesc: "Результат перевірки скопійовано до буфера обміну",
      copyFailed: "Не вдалося скопіювати",
      requestSent: "Заявку відправлено!",
      requestSentDesc: "Заявка #{id} створена. Очікуйте підтвердження від адміністратора.",
      enterTxHash: "Введіть TX Hash транзакції",
      paymentAddress: "Адреса оплати (TRC20 USDT)",
      txHashLabel: "TX Hash",
      txHashPlaceholder: "Введіть TX Hash транзакції...",
      submitRequestBtn: "Подати заявку",
      requestWillBeSent: "Заявка буде відправлена адміністратору в Telegram для підтвердження",
      keyboardShortcuts: "Гарячі клавіші",
      requestsRemaining: "Залишилось запитів",
      statistics: "Статистика",
      checks: "Перевірок",
      checksToday: "Сьогодні",
      threats: "Загроз",
      recentChecksLabel: "Останні перевірки",
      systemLoading: "Завантаження системи...",
      systemActive: "Система активна",
      checksRemaining: "Залишилось перевірок",
      whatIsAnalyzed: "Що аналізується",
      checkProgress: "Прогрес перевірки...",
      scanInProgress: "Сканування в процесі...",
      bulkScan: "Bulk Сканування",
      scan: "Сканувати",
      profile: "Профіль",
      subscription: "Підписка",
      quickActions: "Швидкі дії",
      repeatLastChecks: "Повторіть останні перевірки одним кліком",
      all: "Усі",
      enabled: "Увімкнено",
      disabled: "Вимкнено",
      values: "значень",
      securityScanner: "Сканер безпеки",
      selectTypeAndEnter: "Виберіть тип перевірки та введіть дані для аналізу",
      online: "Онлайн",
      botSyncOk: "Бот синхронізовано",
      checkPlaceholders: {
        ip: "8.8.8.8",
        wallet: "0x1234...abcd",
        email: "user@example.com",
        phone: "+380501234567",
        domain: "example.com",
        url: "https://example.com/path",
        bot: "123456789:ABC-DEF...",
        cve: "CVE-2024-1234",
        hash: "d41d8cd98f00b204e9800998ecf8427e",
        username: "johndoe",
        card: "411111",
        password: "MyP@ssw0rd!",
        dns: "example.com",
        ssl: "example.com",
        mac: "AA:BB:CC:DD:EE:FF",
        exif: "Upload photo",
        geoint: "Select region",
      },
      checkLabels: {
        ip: "IP/GEO",
        wallet: "Крипто Гаманець",
        email: "Email OSINT",
        phone: "Пошук Телефону",
        domain: "Аналіз Домену",
        url: "Сканер URL",
        bot: "Токен Бота",
        cve: "CVE Скан",
        hash: "Перевірка Хешу",
        username: "OSINT Юзернейм",
        card: "BIN Картки",
        password: "Перевірка Паролю",
        dns: "DNS Пошук",
        ssl: "SSL/TLS Перевірка",
        mac: "MAC Пошук",
        exif: "EXIF Аналіз",
        geoint: "GEOINT",
      },
    },
    account: {
      title: "Акаунт",
      profile: "Профіль",
      settings: "Налаштування",
      telegramId: "Telegram ID",
      username: "Ім'я користувача",
      tier: "Рівень",
      requestsLeft: "Залишилось запитів",
      streak: "Серія",
      streakDays: "Днів поспіль",
      language: "Мова",
      notifications: "Сповіщення",
      sessions: "Сесії",
      security: "Безпека",
      syncInfo: "Цей профіль синхронізований між ботом та веб-сайтом",
      editProfile: "Редагувати профіль",
      changePassword: "Змінити пароль",
      totalChecks: "Всього перевірок",
      activeMonitors: "Активні монітори",
      achievements: "Досягнення",
      mostUsedTypes: "Найчастіші типи",
      emailNotifications: "Email сповіщення",
      emailNotificationsDesc: "На пошту",
      telegramNotifications: "Telegram",
      telegramNotificationsDesc: "Повідомлення",
      threatAlerts: "Загрози",
      threatAlertsDesc: "Миттєві алерти",
      updateNotifications: "Оновлення",
      updateNotificationsDesc: "Нові функції",
      activeSessions: "Активні сесії",
      currentSession: "Поточна сесія",
      lastActive: "Останній вхід",
      riskHunter: "Мисливець за ризиками",
      riskHunterDesc: "10 перевірок",
      scamSlayer: "Знищувач скаму",
      scamSlayerDesc: "50 перевірок",
      streakMaster: "Майстер серій",
      streakMasterDesc: "7 днів підряд",
      referralKing: "Король рефералів",
      referralKingDesc: "5 рефералів",
      completed: "Готово",
      interfaceLanguage: "Мова інтерфейсу",
      chooseLanguage: "Оберіть зручну мову",
      apiKey: "API ключ",
      forIntegration: "Для інтеграції",
      upgradeForApi: "Оновіться для API",
      apiAvailable: "API доступний",
      copyKey: "Копіювати",
      keyCopied: "Скопійовано!",
      regenerateKey: "Перегенерувати",
      apiKeyDesc: "Використовуйте цей ключ для доступу до DARKSHARE API",
      subscriptionTitle: "Підписка",
      currentPlan: "Поточний план",
      basicPlan: "Базовий план",
      professionalPlan: "Професійний план",
      corporatePlan: "Корпоративний план",
      upgradePlan: "Оновити план",
      requests: "Запити",
      remaining: "Залишилось",
      lastLogin: "Останній вхід",
      sessionsManage: "Сесії",
      manage: "Керувати",
      referrals: "Рефералів",
      top: "Топ",
      ref: "Реф",
      sessionDeleted: "Сесію завершено",
      sessionDeleteError: "Не вдалося завершити сесію",
      settingsSaved: "Налаштування збережено",
      settingsSaveError: "Помилка збереження налаштувань",
      apiKeyRegenerated: "API ключ перегенеровано",
      apiKeyRegenerateError: "Помилка перегенерації ключа",
      active: "Активна",
      connected: "Підключено",
      deleteAllSessions: "Видалити всі інші сесії",
      allSessionsDeleted: "Всі інші сесії видалено",
      allSessionsDeleteError: "Помилка видалення сесій",
      twoFactorAuth: "Двофакторна автентифікація",
      twoFactorDesc: "Додайте додатковий захист акаунту за допомогою TOTP",
      twoFactorEnabled: "2FA увімкнено",
      twoFactorDisabled: "2FA вимкнено",
      twoFactorSetup: "Налаштувати 2FA",
      twoFactorScanQR: "Відскануйте QR-код у додатку автентифікації",
      twoFactorManualKey: "Або введіть цей ключ вручну",
      twoFactorEnterCode: "Введіть код підтвердження",
      twoFactorVerify: "Підтвердити та увімкнути",
      twoFactorDisable: "Вимкнути 2FA",
      twoFactorEnable: "Увімкнути 2FA",
      twoFactorSuccess: "Двофакторну автентифікацію увімкнено",
      twoFactorDisableSuccess: "Двофакторну автентифікацію вимкнено",
      twoFactorError: "Не вдалося налаштувати 2FA",
      twoFactorInvalidCode: "Невірний код підтвердження",
      twoFactorRequired: "Потрібна двофакторна автентифікація",
      twoFactorLoginDesc: "Введіть код з додатку автентифікації",
      activityHeatmap: "Карта активності",
      activityLast30Days: "Останні 30 днів",
      noActivity: "Немає активності",
      scans: "перевірок",
      securityLevel: "Рівень безпеки",
      levelBeginner: "Початківець",
      levelAnalyst: "Аналітик",
      levelExpert: "Експерт",
      levelElite: "Еліта",
      pushNotifications: "Push-сповіщення",
      pushNotificationsDesc: "Отримувати сповіщення браузера про алерти",
      pushEnabled: "Push-сповіщення увімкнено",
      pushDisabled: "Push-сповіщення вимкнено",
      pushNotSupported: "Push-сповіщення не підтримуються в цьому браузері",
      pushPermissionDenied: "Дозвіл на сповіщення відхилено",
      appInfo: "Інформація про додаток",
      appVersion: "Версія",
      cacheSize: "Розмір кешу",
      lastSync: "Остання синхронізація",
      calculating: "Розраховується...",
    },
    landing: {
      hero: {
        badge: "{N}+ живих OSINT-джерел · 14 баз витоків · без реєстрації",
        title: "Тебе зламали? Це шахрай?",
        titleHighlight: "Дізнайся за секунди.",
        description: "Встав email, телефон, нікнейм, гаманець, домен або IP — і за секунди отримай оцінку ризику 0–100 за {N}+ OSINT-джерелами та 14 базами витоків. Без реєстрації, без зайвих слів — лише реальні знахідки.",
      },
      features: {
        title: "Можливості",
        protection: "Повний захист",
        modules: "10 модулів",
        modulesDesc: "IP, Гаманець, Email, Телефон, Домен, URL, CVE, Хеш, Нікнейм, Бот",
        instant: "Миттєва перевірка",
        realTimeAnalysis: "Аналіз загроз у реальному часі",
        resultInSeconds: "Результат за секунди",
      },
      stats: {
        users: "Користувачі",
        monitors: "Монітори",
        threats: "Загрози",
        today: "Сьогодні",
      },
      cta: {
        webDashboard: "Веб-дашборд",
        telegramBot: "Telegram бот",
        getStarted: "Почати",
        freeStart: "Спробувати безкоштовно",
        apiIntegration: "API інтеграція",
      },
      activity: "Активність",
      topHunters: "Топ хантери",
      realtime: "Реальний час",
      trusted: "Довіра професіоналів",
      todayDetected: {
        title: "Виявлено сьогодні",
        walletsHighRisk: "гаманців з високим ризиком",
        domainsComplaints: "доменів зі скаргами",
        phonesMatches: "телефонів з повторними збігами",
        cta: "Перевір перед переказом",
      },
      whenToUse: {
        badge: "Коли використовувати",
        title: "Перевіряй перед дією",
        subtitle: "Використовуйте DARKSHARE у ключові моменти, щоб захиститися від шахрайства та фінансових втрат",
        cryptoTitle: "Перед крипто-переказом",
        cryptoDesc: "Перевірте гаманець отримувача на зв'язки з міксерами, санкційними списками та підозрілою активністю",
        telegramTitle: "Перед покупкою в Telegram",
        telegramDesc: "Перевірте акаунт продавця, телефон та домен перед оплатою товарів або послуг через Telegram",
        investTitle: "Перед інвестиціями",
        investDesc: "Проаналізуйте домен проєкту, гаманці команди та email для виявлення потенційного скаму або піраміди",
        partnerTitle: "Перед новим партнерством",
        partnerDesc: "Проведіть комплексну перевірку домену, email та цифрового сліду нового партнера перед підписанням угоди",
      },
    },
    monitoring: {
      title: "Моніторинг",
      activeMonitors: "Активні монітори",
      addMonitor: "Додати монітор",
      noMonitors: "Немає активних моніторів",
      noMonitorsHint: "Додайте об'єкт для відстеження змін",
      lastCheck: "Остання перевірка",
      status: {
        active: "Активний",
        paused: "Пауза",
      },
      alertsThisWeek: "Сповіщень за тиждень",
      lastAlert: "Останнє сповіщення",
      delete: "Видалити",
      howItWorks: "Як працює моніторинг?",
      learnAbout: "Дізнайтесь більше про можливості",
      riskTrendUp: "Зріс",
      riskTrendDown: "Знизився",
      riskTrendStable: "Стабільний",
      totalMonitors: "Активних моніторів",
      alertsTotal: "Сповіщень за тиждень",
      lastAlertLabel: "Останнє сповіщення",
      addNewMonitor: "Додати новий монітор",
      addObjectPlaceholder: "Введіть значення...",
      selectType: "Виберіть тип",
      addButton: "Додати",
      monitorCreated: "Монітор створено",
      monitorCreatedDesc: "Об'єкт додано до моніторингу",
      monitorError: "Помилка",
      monitorErrorDesc: "Не вдалося створити монітор",
      deleted: "Видалено",
      deletedDesc: "Монітор видалено",
      enterValueError: "Введіть значення для моніторингу",
      monitoring247: "Автоматичні перевірки",
      monitoring247Desc: "Система автоматично перевіряє додані об'єкти кожні 5 хвилин на зміни рівня ризику.",
      instantAlerts: "Миттєві сповіщення",
      instantAlertsDesc: "При зміні рівня ризику ви отримаєте сповіщення в Telegram та на email.",
      riskTracking: "Трекінг трендів",
      riskTrackingDesc: "Відстежуйте як змінюється рівень ризику об'єктів з часом для прийняття рішень.",
      dataSecurity: "Безпека даних",
      dataSecurityDesc: "Всі дані моніторингу зберігаються в зашифрованому вигляді та недоступні третім особам.",
      typeIp: "IP Адреса",
      typeWallet: "Гаманець",
      typeEmail: "Email",
      typePhone: "Телефон",
      typeDomain: "Домен",
      typeUrl: "URL",
      typeBot: "Telegram-бот",
      typeCve: "CVE",
      typeHash: "Хеш файлу",
      typeUsername: "Юзернейм",
      typeCard: "BIN картки",
      typePassword: "Пароль",
      typeDns: "DNS-запис",
      typeSsl: "SSL-сертифікат",
      typeMac: "MAC-адреса",
    },
    history: {
      title: "Історія",
      noHistory: "Ще немає історії",
      filter: "Фільтр",
      all: "Всі",
      today: "Сьогодні",
      thisWeek: "Цей тиждень",
      thisMonth: "Цей місяць",
      exportCsv: "Експорт CSV",
      exportJson: "Експорт JSON",
      viewReport: "Переглянути звіт",
      totalChecks: "Всього перевірок",
      thisWeekChecks: "Цього тижня",
      criticalRisks: "Критичних ризиків",
      pdfDownloaded: "Завантажено PDF",
      searchPlaceholder: "Пошук по цілі...",
      allTime: "Весь час",
      loadingHistory: "Завантаження історії...",
      nothingFound: "Нічого не знайдено",
      changeFilters: "Спробуйте змінити фільтри або пошуковий запит",
      clearFilters: "Очистити фільтри",
      emptyHistory: "Історія порожня",
      emptyHistoryHint: "Виконайте вашу першу перевірку щоб побачити результати тут",
      startChecking: "Почати перевірку",
      showingResults: "Показано {filtered} з {total} записів",
      newCheck: "Нова перевірка",
      copied: "Скопійовано",
      copiedDesc: "Ціль скопійовано до буферу обміну",
      copyError: "Не вдалося скопіювати",
      riskAll: "Всі",
      riskLow: "Низький",
      riskMedium: "Середній",
      riskHigh: "Високий",
      riskCritical: "Критичний",
    },
    referral: {
      title: "Реферальна програма",
      yourCode: "Ваш код",
      yourLink: "Ваше посилання",
      referralsCount: "Реферали",
      earnings: "Заробіток",
      invite: "Запрошуйте друзів та отримуйте бонуси!",
      howItWorks: "Як це працює",
      copyLink: "Копіювати посилання",
      shareWith: "Поділитися з",
      rewards: "Нагороди",
      pending: "Очікує",
      shareMessage: "Приєднуйся до DARKSHARE - найкращого OSINT сервісу! Використай мій код {code} для отримання бонусів!",
      codeCopied: "Скопійовано!",
      codeCopiedDesc: "Реферальний код скопійовано в буфер обміну",
      linkCopied: "Скопійовано!",
      linkCopiedDesc: "Реферальне посилання скопійовано в буфер обміну",
      copyErrorTitle: "Помилка копіювання",
      copyErrorDesc: "Не вдалося скопіювати код. Спробуйте ще раз.",
      totalReferrals: "Запрошено",
      totalBonus: "Зароблено",
      pendingBonusLabel: "Очікує",
      earnedRequests: "запитів",
      starterBonus: "+5 запитів",
      activeBonus: "+10 запитів + 5% знижка",
      ambassadorBonus: "+30 запитів + 10% знижка",
      eliteBonus: "Безлім запитів + 20% знижка",
      noReferrals: "Поки що немає рефералів",
      inviteFriendsHint: "Поділіться своїм реферальним кодом з друзями та отримуйте бонуси за кожного запрошеного користувача",
      yourReferrals: "Запрошені користувачі",
      joined: "Приєднався",
      referralLink: "Реферальне посилання",
      referralProgram: "Реферальна програма",
      inviteFriendsDesc: "Запрошуй друзів та отримуй бонуси",
      yourRefCode: "Твій реферальний код",
      rewardLevels: "Рівні винагород",
      current: "Поточний",
      bonus: "Бонус",
      waiting: "Очікує",
      referralsLabel: "рефералів",
      howItWorksTitle: "Як це працює?",
      step1: "Поділіться своїм реферальним кодом або посиланням з друзями",
      step2: "Коли друг реєструється за вашим кодом, він отримує +5 безкоштовних запитів",
      step3: "Ви отримуєте +3 запити за кожного запрошеного користувача",
      step4: "Досягайте нових рівнів для отримання більших бонусів та знижок",
      invitedUsers: "Запрошені користувачі",
      copied: "Скопійовано",
      copyBtn: "Копіювати",
      reversh: {
        title: "Партнерська програма Reversh",
        description: "Заробляйте до 70% від залучених клієнтів",
        name: "Ваше ім'я",
        phone: "Номер телефону",
        email: "Email",
        method: "Як плануєте залучати клієнтів?",
        volume: "Очікуваний обсяг на місяць",
        submit: "Надіслати заявку",
        success: "Заявку надіслано!",
        successDesc: "Наша команда зв'яжеться з вами найближчим часом",
      },
    },
    time: {
      justNow: "щойно",
      minutesAgo: "хв тому",
      hoursAgo: "год тому",
      daysAgo: "д тому",
      waiting: "Очікує",
    },
    errors: {
      networkError: "Помилка мережі. Спробуйте ще раз.",
      unauthorized: "Увійдіть для продовження.",
      notFound: "Не знайдено",
      serverError: "Сервіс тимчасово недоступний. Спробуйте за хвилину.",
      invalidInput: "Невірний ввід",
      limitReached: "Денний ліміт безкоштовних перевірок вичерпано. Увійдіть для більшої кількості.",
      detectFormat: "Не вдалося визначити формат. Введіть email, телефон, username, домен, IP або wallet.",
      parseResponse: "Не вдалося розібрати відповідь сервера.",
      quickCheckFailed: "Не вдалося виконати перевірку. Спробуйте ще раз.",
    },
    footer: {
      description: "Професійна платформа для OSINT розвідки та аналізу кіберзагроз. Безпечний та етичний збір відкритих даних.",
      legal: "Правова інформація",
      termsOfService: "Умови використання",
      privacyPolicy: "Політика конфіденційності",
      contact: "Контакт",
      disclaimer: "Відмова від відповідальності",
      disclaimerText: "DARKSHARE надає інструменти OSINT виключно для законних цілей кібербезпеки. Користувачі несуть відповідальність за дотримання місцевого законодавства. Ми збираємо лише загальнодоступну інформацію.",
      allRightsReserved: "Всі права захищені.",
      terms: "Умови",
      privacy: "Приватність",
      systemsOnline: "Системи онлайн",
    },
    mobile: {
      home: "Головна",
      checks: "Перевірки",
      checksToday: "Сьогодні",
      history: "Історія",
      monitoring: "Моніторинг",
      referrals: "Реферали",
      profile: "Профіль",
      pricing: "Тарифи",
      signInTelegram: "Увійти через Telegram",
      telegramBot: "Telegram Bot",
      logout: "Вийти",
    },
    threatFeed: {
      title: "Стрічка Загроз",
      subtitle: "Останні CVE та кіберзагрози в реальному часі",
      autoRefresh: "Оновлення кожні 5 хв",
      threatsCount: "загроз",
      typeCve: "CVE",
      typeMalware: "Шкідливе ПЗ",
      typePhishing: "Фішинг",
      typeBotnet: "Ботнет",
      typeRansomware: "Здирник",
      typeApt: "APT",
    },
    support: {
      title: "Зв'язатися з підтримкою",
      subtitle: "Маєте питання чи потребуєте допомоги? Надішліть нам повідомлення.",
      contactInfo: "Контактна інформація",
      email: "Email підтримки",
      formTitle: "Надіслати звернення",
      nameLabel: "Ваше ім'я",
      namePlaceholder: "Введіть ваше ім'я",
      contactLabel: "Телефон / Telegram / Email",
      contactPlaceholder: "Як з вами зв'язатися?",
      messageLabel: "Повідомлення",
      messagePlaceholder: "Опишіть вашу проблему або питання...",
      sent: "Звернення надіслано",
      sentDesc: "Наша команда розгляне ваше звернення та зв'яжеться з вами.",
    },
    chat: {
      title: "Чат спільноти",
      subtitle: "Обговорюйте ризики безпеки з іншими користувачами",
      empty: "Поки немає повідомлень. Розпочніть розмову!",
      placeholder: "Введіть повідомлення...",
    },
  },
  ru: {
    nav: {
      dashboard: "Дашборд",
      history: "История",
      monitoring: "Мониторинг",
      referral: "Рефералы",
      pricing: "Тарифы",
      account: "Аккаунт",
      support: "Поддержка",
      apiDocs: "API Документация",
      teams: "Команды",
      widget: "Виджет",
      chat: "Чат",
      guide: "Инструкция",
      exif: "EXIF Метаданные",
      geoint: "GEOINT",
      vpn: "VPN",
    },
    common: {
      loading: "Загрузка...",
      error: "Ошибка",
      success: "Успех",
      cancel: "Отмена",
      back: "Назад",
      submit: "Отправить",
      save: "Сохранить",
      delete: "Удалить",
      search: "Поиск",
      close: "Закрыть",
      copy: "Копировать",
      copied: "Скопировано!",
      viewAll: "Показать все",
      learnMore: "Узнать больше",
      comingSoon: "Скоро",
      or: "или",
    },
    auth: {
      login: "Войти",
      logout: "Выйти",
      welcome: "Добро пожаловать",
      signIn: "Войти",
      signInWith: "Войти через",
      signInTelegram: "Войти через Telegram",
      signInGoogle: "Войти через Google",
      noAccount: "Нет аккаунта?",
      createAccount: "Создать аккаунт",
      loginTitle: "Вход в аккаунт",
      loginSubtitle: "Авторизуйтесь через Telegram для доступа",
      protectFrom: "Защитите себя от",
      cyberThreats: "киберугроз",
      loginSuccess: "Вход выполнен",
      loginError: "Ошибка входа",
      loginDescription: "Войдите в панель безопасности",
      riskPlatform: "Платформа разведки рисков",
      initSecure: "Инициализация защищённого соединения...",
      telegramFailed: "Ошибка авторизации Telegram",
    },
    pricing: {
      title: "Тарифные планы",
      subtitle: "Выберите план, который подходит вам",
      plans: "Планы",
      features: "Функции",
      subscribe: "Подписаться",
      free: "Бесплатный",
      pro: "Pro ($10)",
      enterprise: `Enterprise (${monthlyPlanUsd("ENTERPRISE")})`,
      monthly: "Ежемесячно",
      yearly: "Ежегодно",
      popular: "Самый популярный",
      savePercent: "Экономия 20%",
      currentPlan: "Текущий план",
      upgrade: "Обновить",
      requestsPerDay: "Запросов/день",
      unlimitedRequests: "Безлимитные запросы",
      allModules: "Все модули",
      prioritySupport: "Приоритетная поддержка",
      apiAccess: "Доступ к API",
      customIntegrations: "Индивидуальные интеграции",
      paymentUSDT: "Оплата криптовалютой",
      forBeginners: "Для начинающих",
      forProfessionals: "Для профессионалов",
      forTeams: "Для команд и бизнеса",
      perMonth: "/месяц",
      perYear: "/год",
      startFree: "Начать бесплатно",
      payAmount: "Оплатить",
      submitApplication: "Подать заявку на",
      applicationSent: "Заявка подана!",
      applicationSentDesc: "Администратор проверит вашу оплату в ближайшее время",
      paymentNote: "Оплата криптовалютой. Заявка будет отправлена администратору для подтверждения.",
      tronNetwork: "TRON Network",
      instantProcessing: "Мгновенная обработка",
      selectNetwork: "Выберите сеть",
      tonDiscount: "Скидка TON",
      yearlySubscription: "Годовая подписка",
      monthlySubscription: "Месячная подписка",
      addressCopied: "Скопировано!",
      addressCopiedDesc: "Адрес кошелька скопирован в буфер обмена",
      copyError: "Ошибка",
      copyErrorDesc: "Не удалось скопировать адрес",
      enterTxHash: "Введите TX Hash транзакции",
      txHashOptional: "TX Hash (опционально)",
      txHashPlaceholder: "Введите TX Hash транзакции...",
      planLabel: "План",
      checksPerDay15: `${PLAN_DAILY_CHECKS.FREE} проверка в день + ${SIGNUP_BONUS_CHECKS} бонусных при регистрации`,
      basicAnalysis: "Базовый анализ рисков",
      telegramBotAccess: "Доступ к Telegram боту",
      checkHistory: "История проверок",
      checksPerDay100: `${PLAN_DAILY_CHECKS.PRO} проверок в день`,
      aiAnalysis: "Расширенный анализ с AI",
      pdfReports: "PDF отчёты с QR-кодом",
      realTimeMonitoring: "Мониторинг в реальном времени",
      apiBeta: "API доступ (бета)",
      unlimitedChecks: "Неограниченные проверки",
      fullApiAccess: "Полный API доступ",
      support247: "Выделенная поддержка 24/7",
      customReports: "Пользовательские отчёты",
      whiteLabelIntegration: "White-label интеграция",
      slaGuarantees: "SLA гарантии",
      teamAccess: "Командный доступ",
      forGroups: "Для совместных команд",
      newLabel: "Новое",
      groupsAllEnterprise: "Все функции Enterprise включены",
      groupsTeamMembers: "До 10 участников команды",
      groupsSharedReports: "Общая библиотека отчётов",
      groupsTeamDashboard: "Командная аналитика",
      groupsRoleManagement: "Управление доступом по ролям",
      groupsCentralBilling: "Централизованная оплата",
      groupsActivityLog: "Журнал активности команды",
      promoCode: "Промокод",
      promoApplied: "Промокод применён!",
      cryptoPayOpened: "Crypto Pay открыт",
      cryptoPayDesc: "Завершите оплату в CryptoBot. Ваш тариф активируется автоматически.",
      promoInvalid: "Недействительный промокод",
      promoAppliedLabel: "скидка применена",
      apply: "Применить",
      uploadScreenshot: "Загрузить скриншот оплаты",
      chooseFile: "Выбрать файл...",
      timerExpired: "Сессия истекла",
      timerExpiredDesc: "Пожалуйста, откройте окно оплаты снова",
      enterTxOrScreenshot: "Введите TX Hash или загрузите скриншот",
      expired: "Истёк",
      selectPaymentMethod: "Выберите способ оплаты",
      cardPaymentDesc: "Оплата любой картой Visa/Mastercard. Сумма в гривнах, ваш банк конвертирует автоматически.",
      bankConversionNote: "Сумма указана в украинских гривнах (UAH). Ваш банк автоматически конвертирует из вашей валюты по текущему курсу.",
      payWithGooglePay: "Оплатить через Google Pay",
      payWithApplePay: "Оплатить через Apple Pay",
      payWithCryptoPay: "Оплатить через Crypto Pay",
      cryptoPayNote: "Оплата любой криптовалютой через Telegram @CryptoBot",
      cryptoPaySecure: "Безопасная оплата через Telegram CryptoBot",
      payWithCard: "Оплатить через Google Pay / Apple Pay",
      recommended: "Рекомендовано",
      payWithStars: "Оплатить Telegram Stars",
      starsNote: "Оплата звёздами в Telegram",
      starsOfficialPayment: "Официальная оплата Telegram",
      starsRedirectNote: "Вы будете перенаправлены в наш Telegram бот для оплаты звёздами",
      starsSecure: "Безопасная оплата через Telegram Stars",
      continue: "Продолжить",
      totalAmount: "Итого",
    },
    dashboard: {
      title: "Дашборд",
      subtitle: "Платформа анализа рисков",
      checkTypes: {
        ip: "IP/GEO",
        wallet: "Крипто-кошелёк",
        email: "Email",
        phone: "Телефон",
        domain: "Домен",
        url: "URL",
        cve: "CVE",
        hash: "Hash",
        username: "Username",
        bot: "Bot Token",
        card: "Card BIN",
        password: "Пароль",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
      riskLevels: {
        low: "Низкий",
        medium: "Средний",
        high: "Высокий",
        critical: "Критический",
      },
      recentChecks: "Последние проверки",
      noChecks: "Проверок ещё нет",
      runCheck: "Запустить проверку",
      analyzing: "Анализ...",
      results: "Результаты",
      riskScore: "Уровень риска",
      findings: "Находки",
      sources: "Источники",
      downloadPdf: "Скачать PDF",
      addToMonitor: "Добавить в мониторинг",
      newCheck: "Новая проверка",
      selectModule: "Выбрать модуль",
      checkDescriptions: {
        ip: "Анализ IP-адреса через ip-api.com для определения геолокации, ISP провайдера и обнаружения VPN/Proxy сервисов",
        wallet: "Анализ криптовалютных кошельков: паттерны адресов, обнаружение mixer-сервисов, поддержка ETH/BTC/TRX/SOL/LTC/XRP/DOGE и Bybit/Binance UID",
        email: "OSINT-анализ email: валидация домена, обнаружение disposable-адресов, проверка на утечки данных",
        phone: "Анализ телефонных номеров: определение кода страны, идентификация оператора связи, валидация формата",
        domain: "Разведка по домену: анализ TLD, обнаружение typosquatting-атак, поиск подозрительных паттернов",
        url: "Сканирование URL: анализ протокола, обнаружение shortener-сервисов, детекция фишинговых паттернов",
        bot: "Проверка Telegram Bot Token: валидация через API, информация о боте, анализ возможностей и безопасности токена",
        cve: "Проверка CVE уязвимостей через NVD NIST API: CVSS скоринг, описание, рекомендации, CISA KEV каталог",
        hash: "Проверка MD5/SHA1/SHA256 хешей файлов на malware через MalwareBazaar, URLhaus, VirusTotal",
        username: "OSINT поиск по username на различных платформах: GitHub, социальные сети, форумы",
        card: "Валидация BIN номера банковской карты: определение банка-эмитента, типа карты, страны и возможных рисков",
        password: "Анализ стойкости пароля: вычисление энтропии, проверка через HIBP, детекция паттернов, оценка времени взлома",
        dns: "Анализ DNS записей: A, AAAA, MX, NS, TXT, SPF, DMARC, проверка DNSSEC через Google DNS",
        ssl: "Анализ SSL/TLS сертификата: валидность, проверка издателя, HSTS, SAN домены, алгоритм",
        mac: "Поиск MAC-адреса: OUI идентификация производителя, обнаружение VM, классификация unicast/multicast",
        exif: "Извлечение EXIF метаданных из изображений: GPS координаты, модель камеры, дата/время съёмки, обнаружение ПО обработки",
        geoint: "Справочник геолокационной разведки: визуальные маркеры для определения региона — дорожные знаки, архитектура, растительность, ландшафт",
      },
      checkShortDescs: {
        ip: "Геолокация, провайдер, чёрные списки",
        wallet: "Транзакции, миксеры, санкции",
        email: "Утечки данных, связанные аккаунты",
        phone: "Оператор, регион, спам-рейтинг",
        domain: "WHOIS, DNS, репутация",
        url: "Malware, фишинг, редиректы",
        bot: "Валидность, права, безопасность",
        cve: "Уязвимости, CVSS, рекомендации",
        hash: "Malware, сигнатуры, репутация",
        username: "Профили, соцсети, утечки",
        card: "Банк, тип карты, страна",
        password: "Стойкость, утечки, время взлома",
        dns: "Записи, SPF, DMARC, DNSSEC",
        ssl: "Сертификат, издатель, HSTS",
        mac: "Производитель, тип устройства, VM",
        exif: "GPS, камера, дата, софт",
        geoint: "Регионы, знаки, архитектура, флора",
      },
      services: {
        ip: {
          geolocation: "Геолокация",
          geolocationDesc: "Страна, город, координаты",
          ispInfo: "ISP Info",
          ispInfoDesc: "Провайдер, ASN, организация",
          proxyVpn: "Proxy/VPN",
          proxyVpnDesc: "Обнаружение прокси и VPN",
          blacklists: "Чёрные списки",
          blacklistsDesc: "Проверка спам-листов",
        },
        wallet: {
          patternAnalysis: "Анализ паттернов",
          patternAnalysisDesc: "Анализ формата адреса",
          mixerDetection: "Обнаружение миксеров",
          mixerDetectionDesc: "Обнаружение Tornado Cash и др.",
          multiChain: "Multi-Chain",
          multiChainDesc: "ETH, BTC, TRX, SOL, LTC, XRP, DOGE",
          exchangeUid: "UID биржи",
          exchangeUidDesc: "Bybit, Binance UID проверка",
        },
        email: {
          domainCheck: "Проверка домена",
          domainCheckDesc: "Валидация MX и домена",
          disposable: "Одноразовые",
          disposableDesc: "Обнаружение временных email",
          breachCheck: "Утечки данных",
          breachCheckDesc: "Проверка на утечки данных",
          osintScan: "OSINT сканер",
          osintScanDesc: "Поиск связанных аккаунтов",
        },
        phone: {
          countryCode: "Код страны",
          countryCodeDesc: "Определение страны по коду",
          carrierId: "Оператор",
          carrierIdDesc: "Идентификация оператора",
          formatCheck: "Формат",
          formatCheckDesc: "Валидация формата номера",
          typeDetection: "Тип линии",
          typeDetectionDesc: "Мобильный / стационарный",
        },
        domain: {
          tldAnalysis: "TLD Analysis",
          tldAnalysisDesc: "Анализ доменной зоны",
          typosquatting: "Тайпсквоттинг",
          typosquattingDesc: "Обнаружение похожих доменов",
          patterns: "Паттерны",
          patternsDesc: "Подозрительные паттерны в имени",
          reputation: "Репутация",
          reputationDesc: "Проверка репутации",
        },
        url: {
          protocol: "Протокол",
          protocolDesc: "Анализ HTTP/HTTPS протокола",
          shorteners: "Сокращатели",
          shortenersDesc: "Обнаружение bit.ly, t.co и др.",
          phishing: "Фишинг",
          phishingDesc: "Детекция фишинговых URL",
          redirectScan: "Редиректы",
          redirectScanDesc: "Анализ редиректов",
        },
        bot: {
          tokenVerify: "Проверка токена",
          tokenVerifyDesc: "Проверка валидности токена",
          botInfo: "Инфо бота",
          botInfoDesc: "Username, имя, ID бота",
          permissions: "Разрешения",
          permissionsDesc: "Права доступа к группам",
          capabilities: "Возможности",
          capabilitiesDesc: "Inline, WebApp, бизнес",
        },
        cve: {
          nvdLookup: "NVD Lookup",
          nvdLookupDesc: "Поиск в базе NVD NIST",
          cvssScore: "CVSS Score",
          cvssScoreDesc: "Оценка критичности",
          cisaKev: "CISA KEV",
          cisaKevDesc: "Каталог активных уязвимостей",
          recommendations: "Рекомендации",
          recommendationsDesc: "Рекомендации по исправлению",
        },
        hash: {
          malwareBazaar: "MalwareBazaar",
          malwareBazaarDesc: "База вредоносных файлов",
          urlhaus: "URLhaus",
          urlhausDesc: "Проверка URL-ассоциаций",
          virusTotal: "VirusTotal",
          virusTotalDesc: "Мультисканер антивирусов",
          signatureMatch: "Совпадение сигнатур",
          signatureMatchDesc: "Поиск известных сигнатур",
        },
        username: {
          githubProfile: "Профиль GitHub",
          githubProfileDesc: "Профиль и репозитории",
          socialMedia: "Соцсети",
          socialMediaDesc: "Социальные сети",
          forums: "Форумы",
          forumsDesc: "Форумы и сообщества",
          dataBreaches: "Утечки данных",
          dataBreachesDesc: "Проверка утечек данных",
        },
        card: {
          binLookup: "BIN Lookup",
          binLookupDesc: "Информация о BIN номере",
          bankInfo: "Инфо банка",
          bankInfoDesc: "Банк-эмитент карты",
          cardType: "Тип карты",
          cardTypeDesc: "Дебетовая/кредитная",
          country: "Country",
          countryDesc: "Страна выпуска",
        },
        password: {
          entropyCalc: "Энтропия",
          entropyCalcDesc: "Вычисление битовой стойкости",
          breachCheck: "Проверка утечек",
          breachCheckDesc: "Поиск в базе HIBP",
          patternDetect: "Паттерны",
          patternDetectDesc: "Клавиатурные последовательности",
          crackTime: "Время взлома",
          crackTimeDesc: "Оценка online/offline",
        },
        dns: {
          aRecords: "A/AAAA записи",
          aRecordsDesc: "Резолюция IP-адресов",
          mxRecords: "MX записи",
          mxRecordsDesc: "Конфигурация почтовых серверов",
          spfDmarc: "SPF/DMARC",
          spfDmarcDesc: "Аутентификация почты",
          dnssec: "DNSSEC",
          dnssecDesc: "Расширения безопасности DNS",
        },
        ssl: {
          certValidity: "Сертификат",
          certValidityDesc: "Проверка валидности",
          issuerCheck: "Издатель",
          issuerCheckDesc: "Центр сертификации",
          hstsCheck: "HSTS",
          hstsCheckDesc: "Политика транспортной безопасности",
          sanAnalysis: "SAN домены",
          sanAnalysisDesc: "Альтернативные имена",
        },
        mac: {
          ouiLookup: "OUI поиск",
          ouiLookupDesc: "Идентификатор производителя",
          vendorId: "Производитель",
          vendorIdDesc: "Производитель устройства",
          vmDetect: "VM обнаружение",
          vmDetectDesc: "Проверка виртуальной машины",
          typeAnalysis: "Тип",
          typeAnalysisDesc: "Анализ unicast/multicast",
        },
        exif: {
          gpsData: "GPS данные",
          gpsDataDesc: "Координаты местоположения",
          cameraInfo: "Камера",
          cameraInfoDesc: "Модель и параметры",
          dateTime: "Дата/Время",
          dateTimeDesc: "Время съёмки",
          software: "Софт",
          softwareDesc: "Программа обработки",
        },
        geoint: {
          regionHints: "Подсказки региона",
          regionHintsDesc: "Определение места",
          roadSigns: "Дорожные знаки",
          roadSignsDesc: "Анализ типов знаков",
          architecture: "Архитектура",
          architectureDesc: "Стиль зданий",
          vegetation: "Растительность",
          vegetationDesc: "Флора и ландшафт",
        },
      },
      bulkMode: "Массовая проверка",
      singleMode: "Одиночный режим",
      bulkPlaceholder: "Введите значения (по одному на строку, макс. 20)",
      bulkMax: "Максимум 20 значений за раз",
      bulkComplete: "Bulk проверка завершена",
      bulkChecked: "Проверено {count} объектов",
      limitReachedTitle: "Лимит исчерпан",
      limitReachedDesc: "Ваши бесплатные запросы закончились. Выберите тарифный план для продолжения.",
      enterValueError: "Введите значение для проверки",
      checkError: "Не удалось выполнить проверку",
      resultCopied: "Скопировано!",
      resultCopiedDesc: "Результат проверки скопирован в буфер обмена",
      copyFailed: "Не удалось скопировать",
      requestSent: "Заявка отправлена!",
      requestSentDesc: "Заявка #{id} создана. Ожидайте подтверждения от администратора.",
      enterTxHash: "Введите TX Hash транзакции",
      paymentAddress: "Адрес оплаты (TRC20 USDT)",
      txHashLabel: "TX Hash",
      txHashPlaceholder: "Введите TX Hash транзакции...",
      submitRequestBtn: "Подать заявку",
      requestWillBeSent: "Заявка будет отправлена администратору в Telegram для подтверждения",
      keyboardShortcuts: "Горячие клавиши",
      requestsRemaining: "Осталось запросов",
      statistics: "Статистика",
      checks: "Проверок",
      checksToday: "Сегодня",
      threats: "Угроз",
      recentChecksLabel: "Последние проверки",
      systemLoading: "Загрузка системы...",
      systemActive: "Система активна",
      checksRemaining: "Осталось проверок",
      whatIsAnalyzed: "Что анализируется",
      checkProgress: "Прогресс проверки...",
      scanInProgress: "Сканирование в процессе...",
      bulkScan: "Bulk Сканирование",
      scan: "Сканировать",
      profile: "Профиль",
      subscription: "Подписка",
      quickActions: "Быстрые действия",
      repeatLastChecks: "Повторите последние проверки одним кликом",
      all: "Все",
      enabled: "Включено",
      disabled: "Выключено",
      values: "значений",
      securityScanner: "Сканер безопасности",
      selectTypeAndEnter: "Выберите тип проверки и введите данные для анализа",
      online: "Онлайн",
      botSyncOk: "Бот синхронизирован",
      checkPlaceholders: {
        ip: "8.8.8.8",
        wallet: "0x1234...abcd",
        email: "user@example.com",
        phone: "+380501234567",
        domain: "example.com",
        url: "https://example.com/path",
        bot: "123456789:ABC-DEF...",
        cve: "CVE-2024-1234",
        hash: "d41d8cd98f00b204e9800998ecf8427e",
        username: "johndoe",
        card: "411111",
        password: "MyP@ssw0rd!",
        dns: "example.com",
        ssl: "example.com",
        mac: "AA:BB:CC:DD:EE:FF",
        exif: "Upload photo",
        geoint: "Select region",
      },
      checkLabels: {
        ip: "IP/GEO",
        wallet: "Крипто Кошелёк",
        email: "Email OSINT",
        phone: "Поиск Телефона",
        domain: "Анализ Домена",
        url: "Сканер URL",
        bot: "Токен Бота",
        cve: "CVE Скан",
        hash: "Проверка Хеша",
        username: "OSINT Юзернейм",
        card: "BIN Карты",
        password: "Проверка Пароля",
        dns: "DNS Поиск",
        ssl: "SSL/TLS Проверка",
        mac: "MAC Поиск",
        exif: "EXIF Анализ",
        geoint: "GEOINT",
      },
    },
    account: {
      title: "Аккаунт",
      profile: "Профиль",
      settings: "Настройки",
      telegramId: "Telegram ID",
      username: "Имя пользователя",
      tier: "Уровень",
      requestsLeft: "Осталось запросов",
      streak: "Серия",
      streakDays: "Дней подряд",
      language: "Язык",
      notifications: "Уведомления",
      sessions: "Сессии",
      security: "Безопасность",
      syncInfo: "Этот профиль синхронизирован между ботом и веб-сайтом",
      editProfile: "Редактировать профиль",
      changePassword: "Изменить пароль",
      totalChecks: "Всего проверок",
      activeMonitors: "Активные мониторы",
      achievements: "Достижения",
      mostUsedTypes: "Часто используемые типы",
      emailNotifications: "Email уведомления",
      emailNotificationsDesc: "На почту",
      telegramNotifications: "Telegram",
      telegramNotificationsDesc: "Сообщения",
      threatAlerts: "Угрозы",
      threatAlertsDesc: "Мгновенные алерты",
      updateNotifications: "Обновления",
      updateNotificationsDesc: "Новые функции",
      activeSessions: "Активные сессии",
      currentSession: "Текущая сессия",
      lastActive: "Последний вход",
      riskHunter: "Охотник за рисками",
      riskHunterDesc: "10 проверок",
      scamSlayer: "Истребитель скама",
      scamSlayerDesc: "50 проверок",
      streakMaster: "Мастер серий",
      streakMasterDesc: "7 дней подряд",
      referralKing: "Король рефералов",
      referralKingDesc: "5 рефералов",
      completed: "Готово",
      interfaceLanguage: "Язык интерфейса",
      chooseLanguage: "Выберите удобный язык",
      apiKey: "API ключ",
      forIntegration: "Для интеграции",
      upgradeForApi: "Обновитесь для API",
      apiAvailable: "API доступен",
      copyKey: "Копировать",
      keyCopied: "Скопировано!",
      regenerateKey: "Перегенерировать",
      apiKeyDesc: "Используйте этот ключ для доступа к DARKSHARE API",
      subscriptionTitle: "Подписка",
      currentPlan: "Текущий план",
      basicPlan: "Базовый план",
      professionalPlan: "Профессиональный план",
      corporatePlan: "Корпоративный план",
      upgradePlan: "Обновить план",
      requests: "Запросы",
      remaining: "Осталось",
      lastLogin: "Последний вход",
      sessionsManage: "Сессии",
      manage: "Управление",
      referrals: "Рефералов",
      top: "Топ",
      ref: "Реф",
      sessionDeleted: "Сессия завершена",
      sessionDeleteError: "Не удалось завершить сессию",
      settingsSaved: "Настройки сохранены",
      settingsSaveError: "Ошибка сохранения настроек",
      apiKeyRegenerated: "API ключ перегенерирован",
      apiKeyRegenerateError: "Ошибка перегенерации ключа",
      active: "Активна",
      connected: "Подключено",
      deleteAllSessions: "Удалить все другие сессии",
      allSessionsDeleted: "Все другие сессии удалены",
      allSessionsDeleteError: "Ошибка удаления сессий",
      twoFactorAuth: "Двухфакторная аутентификация",
      twoFactorDesc: "Добавьте дополнительную защиту аккаунта с помощью TOTP",
      twoFactorEnabled: "2FA включена",
      twoFactorDisabled: "2FA отключена",
      twoFactorSetup: "Настроить 2FA",
      twoFactorScanQR: "Отсканируйте QR-код в приложении аутентификации",
      twoFactorManualKey: "Или введите этот ключ вручную",
      twoFactorEnterCode: "Введите код подтверждения",
      twoFactorVerify: "Подтвердить и включить",
      twoFactorDisable: "Отключить 2FA",
      twoFactorEnable: "Включить 2FA",
      twoFactorSuccess: "Двухфакторная аутентификация включена",
      twoFactorDisableSuccess: "Двухфакторная аутентификация отключена",
      twoFactorError: "Не удалось настроить 2FA",
      twoFactorInvalidCode: "Неверный код подтверждения",
      twoFactorRequired: "Требуется двухфакторная аутентификация",
      twoFactorLoginDesc: "Введите код из приложения аутентификации",
      activityHeatmap: "Карта активности",
      activityLast30Days: "Последние 30 дней",
      noActivity: "Нет активности",
      scans: "проверок",
      securityLevel: "Уровень безопасности",
      levelBeginner: "Новичок",
      levelAnalyst: "Аналитик",
      levelExpert: "Эксперт",
      levelElite: "Элита",
      pushNotifications: "Push-уведомления",
      pushNotificationsDesc: "Получать уведомления браузера об алертах",
      pushEnabled: "Push-уведомления включены",
      pushDisabled: "Push-уведомления отключены",
      pushNotSupported: "Push-уведомления не поддерживаются в этом браузере",
      pushPermissionDenied: "Разрешение на уведомления отклонено",
      appInfo: "Информация о приложении",
      appVersion: "Версия",
      cacheSize: "Размер кеша",
      lastSync: "Последняя синхронизация",
      calculating: "Вычисляется...",
    },
    landing: {
      hero: {
        badge: "{N}+ живых OSINT-источников · 14 баз утечек · без регистрации",
        title: "Тебя взломали? Это мошенник?",
        titleHighlight: "Узнай за секунды.",
        description: "Вставь email, телефон, ник, кошелёк, домен или IP — и за секунды получи оценку риска 0–100 по {N}+ OSINT-источникам и 14 базам утечек. Без регистрации, без лишних слов — только реальные находки.",
      },
      features: {
        title: "Возможности",
        protection: "Полная защита",
        modules: "10 модулей",
        modulesDesc: "IP, Кошелёк, Email, Телефон, Домен, URL, CVE, Хеш, Ник, Бот",
        instant: "Мгновенная проверка",
        realTimeAnalysis: "Анализ угроз в реальном времени",
        resultInSeconds: "Результат за секунды",
      },
      stats: {
        users: "Пользователи",
        monitors: "Мониторы",
        threats: "Угрозы",
        today: "Сегодня",
      },
      cta: {
        webDashboard: "Веб-дашборд",
        telegramBot: "Telegram бот",
        getStarted: "Начать",
        freeStart: "Попробовать бесплатно",
        apiIntegration: "API интеграция",
      },
      activity: "Активность",
      topHunters: "Топ хантеры",
      realtime: "Реальное время",
      trusted: "Доверие профессионалов",
      todayDetected: {
        title: "Обнаружено сегодня",
        walletsHighRisk: "кошельков с высоким риском",
        domainsComplaints: "доменов с жалобами",
        phonesMatches: "телефонов с повторными совпадениями",
        cta: "Проверь перед переводом",
      },
      whenToUse: {
        badge: "Когда использовать",
        title: "Проверяй перед действием",
        subtitle: "Используйте DARKSHARE в ключевые моменты, чтобы защититься от мошенничества и финансовых потерь",
        cryptoTitle: "Перед крипто-переводом",
        cryptoDesc: "Проверьте кошелёк получателя на связи с миксерами, санкционными списками и подозрительной активностью",
        telegramTitle: "Перед покупкой в Telegram",
        telegramDesc: "Проверьте аккаунт продавца, телефон и домен перед оплатой товаров или услуг через Telegram",
        investTitle: "Перед инвестициями",
        investDesc: "Проанализируйте домен проекта, кошельки команды и email для выявления потенциального скама или пирамиды",
        partnerTitle: "Перед новым партнёрством",
        partnerDesc: "Проведите комплексную проверку домена, email и цифрового следа нового партнёра перед подписанием сделки",
      },
    },
    monitoring: {
      title: "Мониторинг",
      activeMonitors: "Активные мониторы",
      addMonitor: "Добавить монитор",
      noMonitors: "Нет активных мониторов",
      noMonitorsHint: "Добавьте объект для отслеживания изменений",
      lastCheck: "Последняя проверка",
      status: {
        active: "Активный",
        paused: "Пауза",
      },
      alertsThisWeek: "Уведомлений за неделю",
      lastAlert: "Последнее уведомление",
      delete: "Удалить",
      howItWorks: "Как работает мониторинг?",
      learnAbout: "Узнайте о возможностях",
      riskTrendUp: "Вырос",
      riskTrendDown: "Снизился",
      riskTrendStable: "Стабильный",
      totalMonitors: "Активных мониторов",
      alertsTotal: "Уведомлений за неделю",
      lastAlertLabel: "Последнее уведомление",
      addNewMonitor: "Добавить новый монитор",
      addObjectPlaceholder: "Введите значение...",
      selectType: "Выберите тип",
      addButton: "Добавить",
      monitorCreated: "Монитор создан",
      monitorCreatedDesc: "Объект добавлен в мониторинг",
      monitorError: "Ошибка",
      monitorErrorDesc: "Не удалось создать монитор",
      deleted: "Удалено",
      deletedDesc: "Монитор удалён",
      enterValueError: "Введите значение для мониторинга",
      monitoring247: "Автоматические проверки",
      monitoring247Desc: "Система автоматически проверяет добавленные объекты каждые 5 минут на изменения уровня риска.",
      instantAlerts: "Мгновенные уведомления",
      instantAlertsDesc: "При изменении уровня риска вы получите уведомление в Telegram и на email.",
      riskTracking: "Трекинг трендов",
      riskTrackingDesc: "Отслеживайте как меняется уровень риска объектов со временем для принятия решений.",
      dataSecurity: "Безопасность данных",
      dataSecurityDesc: "Все данные мониторинга хранятся в зашифрованном виде и недоступны третьим лицам.",
      typeIp: "IP Адрес",
      typeWallet: "Кошелёк",
      typeEmail: "Email",
      typePhone: "Телефон",
      typeDomain: "Домен",
      typeUrl: "URL",
      typeBot: "Telegram-бот",
      typeCve: "CVE",
      typeHash: "Хеш файла",
      typeUsername: "Юзернейм",
      typeCard: "BIN карты",
      typePassword: "Пароль",
      typeDns: "DNS-запись",
      typeSsl: "SSL-сертификат",
      typeMac: "MAC-адрес",
    },
    history: {
      title: "История",
      noHistory: "Истории ещё нет",
      filter: "Фильтр",
      all: "Все",
      today: "Сегодня",
      thisWeek: "Эта неделя",
      thisMonth: "Этот месяц",
      exportCsv: "Экспорт CSV",
      exportJson: "Экспорт JSON",
      viewReport: "Посмотреть отчёт",
      totalChecks: "Всего проверок",
      thisWeekChecks: "На этой неделе",
      criticalRisks: "Критических рисков",
      pdfDownloaded: "Скачано PDF",
      searchPlaceholder: "Поиск по цели...",
      allTime: "Всё время",
      loadingHistory: "Загрузка истории...",
      nothingFound: "Ничего не найдено",
      changeFilters: "Попробуйте изменить фильтры или поисковый запрос",
      clearFilters: "Очистить фильтры",
      emptyHistory: "История пуста",
      emptyHistoryHint: "Выполните вашу первую проверку чтобы увидеть результаты здесь",
      startChecking: "Начать проверку",
      showingResults: "Показано {filtered} из {total} записей",
      newCheck: "Новая проверка",
      copied: "Скопировано",
      copiedDesc: "Цель скопирована в буфер обмена",
      copyError: "Не удалось скопировать",
      riskAll: "Все",
      riskLow: "Низкий",
      riskMedium: "Средний",
      riskHigh: "Высокий",
      riskCritical: "Критический",
    },
    referral: {
      title: "Реферальная программа",
      yourCode: "Ваш код",
      yourLink: "Ваша ссылка",
      referralsCount: "Рефералы",
      earnings: "Заработок",
      invite: "Приглашайте друзей и получайте бонусы!",
      howItWorks: "Как это работает",
      copyLink: "Копировать ссылку",
      shareWith: "Поделиться с",
      rewards: "Награды",
      pending: "Ожидает",
      shareMessage: "Присоединяйся к DARKSHARE - лучшему OSINT сервису! Используй мой код {code} для получения бонусов!",
      codeCopied: "Скопировано!",
      codeCopiedDesc: "Реферальный код скопирован в буфер обмена",
      linkCopied: "Скопировано!",
      linkCopiedDesc: "Реферальная ссылка скопирована в буфер обмена",
      copyErrorTitle: "Ошибка копирования",
      copyErrorDesc: "Не удалось скопировать код. Попробуйте ещё раз.",
      totalReferrals: "Приглашено",
      totalBonus: "Заработано",
      pendingBonusLabel: "Ожидает",
      earnedRequests: "запросов",
      starterBonus: "+5 запросов",
      activeBonus: "+10 запросов + 5% скидка",
      ambassadorBonus: "+30 запросов + 10% скидка",
      eliteBonus: "Безлим запросов + 20% скидка",
      noReferrals: "Пока нет рефералов",
      inviteFriendsHint: "Поделитесь своим реферальным кодом с друзьями и получайте бонусы за каждого приглашённого пользователя",
      yourReferrals: "Приглашённые пользователи",
      joined: "Присоединился",
      referralLink: "Реферальная ссылка",
      referralProgram: "Реферальная программа",
      inviteFriendsDesc: "Приглашайте друзей и получайте бонусы",
      yourRefCode: "Ваш реферальный код",
      rewardLevels: "Уровни наград",
      current: "Текущий",
      bonus: "Бонус",
      waiting: "Ожидает",
      referralsLabel: "рефералов",
      howItWorksTitle: "Как это работает?",
      step1: "Поделитесь своим реферальным кодом или ссылкой с друзьями",
      step2: "Когда друг регистрируется по вашему коду, он получает +5 бесплатных запросов",
      step3: "Вы получаете +3 запроса за каждого приглашённого пользователя",
      step4: "Достигайте новых уровней для получения больших бонусов и скидок",
      invitedUsers: "Приглашённые пользователи",
      copied: "Скопировано",
      copyBtn: "Копировать",
      reversh: {
        title: "Партнёрская программа Reversh",
        description: "Зарабатывайте до 70% от привлечённых клиентов",
        name: "Ваше имя",
        phone: "Номер телефона",
        email: "Email",
        method: "Как планируете привлекать клиентов?",
        volume: "Ожидаемый объём в месяц",
        submit: "Отправить заявку",
        success: "Заявка отправлена!",
        successDesc: "Наша команда свяжется с вами в ближайшее время",
      },
    },
    time: {
      justNow: "только что",
      minutesAgo: "мин назад",
      hoursAgo: "ч назад",
      daysAgo: "д назад",
      waiting: "Ожидание",
    },
    errors: {
      networkError: "Ошибка сети. Попробуйте ещё раз.",
      unauthorized: "Войдите для продолжения.",
      notFound: "Не найдено",
      serverError: "Сервис временно недоступен. Попробуйте через минуту.",
      invalidInput: "Неверный ввод",
      limitReached: "Дневной лимит бесплатных проверок исчерпан. Войдите для большего количества.",
      detectFormat: "Не удалось определить формат. Введите email, телефон, username, домен, IP или wallet.",
      parseResponse: "Не удалось разобрать ответ сервера.",
      quickCheckFailed: "Не удалось выполнить проверку. Попробуйте ещё раз.",
    },
    footer: {
      description: "Профессиональная платформа для OSINT разведки и анализа киберугроз. Безопасный и этичный сбор открытых данных.",
      legal: "Правовая информация",
      termsOfService: "Условия использования",
      privacyPolicy: "Политика конфиденциальности",
      contact: "Контакт",
      disclaimer: "Отказ от ответственности",
      disclaimerText: "DARKSHARE предоставляет инструменты OSINT исключительно для законных целей кибербезопасности. Пользователи несут ответственность за соблюдение местного законодательства. Мы собираем только общедоступную информацию.",
      allRightsReserved: "Все права защищены.",
      terms: "Условия",
      privacy: "Приватность",
      systemsOnline: "Системы онлайн",
    },
    mobile: {
      home: "Главная",
      checks: "Проверки",
      checksToday: "Сегодня",
      history: "История",
      monitoring: "Мониторинг",
      referrals: "Рефералы",
      profile: "Профиль",
      pricing: "Тарифы",
      signInTelegram: "Войти через Telegram",
      telegramBot: "Telegram Bot",
      logout: "Выйти",
    },
    threatFeed: {
      title: "Лента Угроз",
      subtitle: "Последние CVE и киберугрозы в реальном времени",
      autoRefresh: "Обновление каждые 5 мин",
      threatsCount: "угроз",
      typeCve: "CVE",
      typeMalware: "Вредоносное ПО",
      typePhishing: "Фишинг",
      typeBotnet: "Ботнет",
      typeRansomware: "Вымогатель",
      typeApt: "APT",
    },
    support: {
      title: "Связаться с поддержкой",
      subtitle: "Есть вопрос или нужна помощь? Отправьте нам сообщение.",
      contactInfo: "Контактная информация",
      email: "Email поддержки",
      formTitle: "Отправить обращение",
      nameLabel: "Ваше имя",
      namePlaceholder: "Введите ваше имя",
      contactLabel: "Телефон / Telegram / Email",
      contactPlaceholder: "Как с вами связаться?",
      messageLabel: "Сообщение",
      messagePlaceholder: "Опишите вашу проблему или вопрос...",
      sent: "Обращение отправлено",
      sentDesc: "Наша команда рассмотрит ваше обращение и свяжется с вами.",
    },
    chat: {
      title: "Чат сообщества",
      subtitle: "Обсуждайте риски безопасности с другими пользователями",
      empty: "Пока нет сообщений. Начните разговор!",
      placeholder: "Введите сообщение...",
    },
  },
  es: {
    nav: {
      dashboard: "Panel",
      history: "Historial",
      monitoring: "Monitoreo",
      referral: "Referidos",
      pricing: "Precios",
      account: "Cuenta",
      support: "Soporte",
      apiDocs: "API Docs",
      teams: "Equipos",
      widget: "Widget",
      chat: "Chat",
      guide: "Guía",
      exif: "EXIF Metadatos",
      geoint: "GEOINT",
      vpn: "VPN",
    },
    common: {
      loading: "Cargando...",
      error: "Error",
      success: "Éxito",
      cancel: "Cancelar",
      back: "Atrás",
      submit: "Enviar",
      save: "Guardar",
      delete: "Eliminar",
      search: "Buscar",
      close: "Cerrar",
      copy: "Copiar",
      copied: "¡Copiado!",
      viewAll: "Ver todo",
      learnMore: "Más información",
      comingSoon: "Próximamente",
      or: "o",
    },
    auth: {
      login: "Iniciar sesión",
      logout: "Cerrar sesión",
      welcome: "Bienvenido",
      signIn: "Iniciar sesión",
      signInWith: "Iniciar sesión con",
      signInTelegram: "Iniciar sesión con Telegram",
      signInGoogle: "Iniciar sesión con Google",
      noAccount: "¿Sin cuenta?",
      createAccount: "Crear cuenta",
      loginTitle: "Inicio de sesión",
      loginSubtitle: "Autoriza a través de Telegram para acceder",
      protectFrom: "Protégete de",
      cyberThreats: "amenazas cibernéticas",
      loginSuccess: "Inicio de sesión exitoso",
      loginError: "Error de inicio de sesión",
      loginDescription: "Inicia sesión para acceder a tu panel de seguridad",
      riskPlatform: "Plataforma de inteligencia de riesgos",
      initSecure: "Inicializando conexión segura...",
      telegramFailed: "Error de autenticación de Telegram",
    },
    pricing: {
      title: "Planes de precios",
      subtitle: "Elige el plan que se adapte a ti",
      plans: "Planes",
      features: "Características",
      subscribe: "Suscribirse",
      free: "Gratis",
      pro: "Pro ($10)",
      enterprise: `Enterprise (${monthlyPlanUsd("ENTERPRISE")})`,
      monthly: "Mensual",
      yearly: "Anual",
      popular: "Más popular",
      savePercent: "Ahorra 20%",
      currentPlan: "Plan actual",
      upgrade: "Mejorar",
      requestsPerDay: "Solicitudes/día",
      unlimitedRequests: "Solicitudes ilimitadas",
      allModules: "Todos los módulos",
      prioritySupport: "Soporte prioritario",
      apiAccess: "Acceso API",
      customIntegrations: "Integraciones personalizadas",
      paymentUSDT: "Pago con criptomoneda",
      forBeginners: "Para principiantes",
      forProfessionals: "Para profesionales",
      forTeams: "Para equipos y negocios",
      perMonth: "/mes",
      perYear: "/año",
      startFree: "Comenzar gratis",
      payAmount: "Pagar",
      submitApplication: "Enviar solicitud para",
      applicationSent: "¡Solicitud enviada!",
      applicationSentDesc: "El administrador verificará su pago en breve",
      paymentNote: "Pago con criptomoneda. La solicitud será enviada al administrador para confirmación.",
      tronNetwork: "TRON Network",
      instantProcessing: "Procesamiento instantáneo",
      selectNetwork: "Seleccionar red",
      tonDiscount: "Descuento TON",
      yearlySubscription: "Suscripción anual",
      monthlySubscription: "Suscripción mensual",
      addressCopied: "¡Copiado!",
      addressCopiedDesc: "Dirección de billetera copiada al portapapeles",
      copyError: "Error",
      copyErrorDesc: "No se pudo copiar la dirección",
      enterTxHash: "Ingrese el TX Hash de la transacción",
      txHashOptional: "TX Hash (opcional)",
      txHashPlaceholder: "Ingrese el TX Hash de la transacción...",
      planLabel: "Plan",
      checksPerDay15: `${PLAN_DAILY_CHECKS.FREE} verificación por día + ${SIGNUP_BONUS_CHECKS} de bono al registrarse`,
      basicAnalysis: "Análisis básico de riesgos",
      telegramBotAccess: "Acceso al bot de Telegram",
      checkHistory: "Historial de verificaciones",
      checksPerDay100: `${PLAN_DAILY_CHECKS.PRO} verificaciones por día`,
      aiAnalysis: "Análisis extendido con IA",
      pdfReports: "Informes PDF con código QR",
      realTimeMonitoring: "Monitoreo en tiempo real",
      apiBeta: "Acceso API (beta)",
      unlimitedChecks: "Verificaciones ilimitadas",
      fullApiAccess: "Acceso completo a API",
      support247: "Soporte dedicado 24/7",
      customReports: "Informes personalizados",
      whiteLabelIntegration: "Integración white-label",
      slaGuarantees: "Garantías SLA",
      teamAccess: "Acceso de equipo",
      forGroups: "Para equipos colaborativos",
      newLabel: "Nuevo",
      groupsAllEnterprise: "Todas las funciones Enterprise incluidas",
      groupsTeamMembers: "Hasta 10 miembros del equipo",
      groupsSharedReports: "Biblioteca de informes compartida",
      groupsTeamDashboard: "Panel de análisis del equipo",
      groupsRoleManagement: "Control de acceso basado en roles",
      groupsCentralBilling: "Facturación centralizada",
      groupsActivityLog: "Registro de actividad del equipo",
      promoCode: "Código promocional",
      promoApplied: "Código promocional aplicado!",
      cryptoPayOpened: "Crypto Pay abierto",
      cryptoPayDesc: "Completa el pago en CryptoBot. Tu plan se activará automáticamente.",
      promoInvalid: "Código promocional inválido",
      promoAppliedLabel: "descuento aplicado",
      apply: "Aplicar",
      uploadScreenshot: "Subir captura de pantalla del pago",
      chooseFile: "Elegir archivo...",
      timerExpired: "Sesión expirada",
      timerExpiredDesc: "Por favor, vuelva a abrir la ventana de pago",
      enterTxOrScreenshot: "Ingrese TX Hash o suba una captura de pantalla",
      expired: "Expirado",
      selectPaymentMethod: "Seleccione método de pago",
      cardPaymentDesc: "Pague con cualquier tarjeta Visa/Mastercard. Importe en UAH, su banco convierte automáticamente.",
      bankConversionNote: "El importe está en grivnas ucranianas (UAH). Su banco convertirá automáticamente desde su moneda al tipo de cambio actual.",
      payWithGooglePay: "Pagar con Google Pay",
      payWithApplePay: "Pagar con Apple Pay",
      payWithCryptoPay: "Pagar con Crypto Pay",
      cryptoPayNote: "Pague con cualquier criptomoneda a través de Telegram @CryptoBot",
      cryptoPaySecure: "Pago seguro a través de Telegram CryptoBot",
      payWithCard: "Pagar con Google Pay / Apple Pay",
      recommended: "Recomendado",
      payWithStars: "Pagar con Telegram Stars",
      starsNote: "Pagar con estrellas en Telegram",
      starsOfficialPayment: "Pago oficial de Telegram",
      starsRedirectNote: "Serás redirigido a nuestro bot de Telegram para completar el pago con estrellas",
      starsSecure: "Pago seguro a través de Telegram Stars",
      continue: "Continuar",
      totalAmount: "Total",
    },
    dashboard: {
      title: "Panel",
      subtitle: "Plataforma de inteligencia de riesgos",
      checkTypes: {
        ip: "IP/GEO",
        wallet: "Crypto Wallet",
        email: "Email",
        phone: "Teléfono",
        domain: "Dominio",
        url: "URL",
        cve: "CVE",
        hash: "Hash",
        username: "Usuario",
        bot: "Bot Token",
        card: "Card BIN",
        password: "Contraseña",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
      riskLevels: {
        low: "Bajo",
        medium: "Medio",
        high: "Alto",
        critical: "Crítico",
      },
      recentChecks: "Verificaciones recientes",
      noChecks: "Sin verificaciones aún",
      runCheck: "Ejecutar verificación",
      analyzing: "Analizando...",
      results: "Resultados",
      riskScore: "Puntuación de riesgo",
      findings: "Hallazgos",
      sources: "Fuentes",
      downloadPdf: "Descargar PDF",
      addToMonitor: "Añadir al monitoreo",
      newCheck: "Nueva verificación",
      selectModule: "Seleccionar módulo",
      checkDescriptions: {
        ip: "Análisis de dirección IP vía ip-api.com para geolocalización, proveedor ISP y detección de VPN/Proxy",
        wallet: "Análisis de billeteras cripto: patrones de direcciones, detección de mixers, soporte ETH/BTC/TRX/SOL/LTC/XRP/DOGE y Bybit/Binance UID",
        email: "Análisis OSINT de email: validación de dominio, detección de direcciones desechables, verificación de filtraciones",
        phone: "Análisis de números telefónicos: identificación de código de país, detección de operador, validación de formato",
        domain: "Inteligencia de dominio: análisis TLD, detección de typosquatting, búsqueda de patrones sospechosos",
        url: "Escaneo de URL: análisis de protocolo, detección de acortadores, detección de phishing",
        bot: "Verificación de Telegram Bot Token: validación API, información del bot, análisis de seguridad del token",
        cve: "Verificación de vulnerabilidades CVE vía NVD NIST API: puntuación CVSS, descripción, recomendaciones, catálogo CISA KEV",
        hash: "Verificación de hashes MD5/SHA1/SHA256 para malware vía MalwareBazaar, URLhaus, VirusTotal",
        username: "Búsqueda OSINT de usuario en plataformas: GitHub, redes sociales, foros",
        card: "Validación de BIN de tarjeta bancaria: banco emisor, tipo de tarjeta, país e identificación de riesgos",
        password: "Análisis de fortaleza de contraseña: cálculo de entropía, verificación HIBP, detección de patrones, estimación de tiempo de descifrado",
        dns: "Análisis de registros DNS: A, AAAA, MX, NS, TXT, SPF, DMARC, verificación DNSSEC vía Google DNS",
        ssl: "Análisis de certificado SSL/TLS: validez, verificación de emisor, HSTS, dominios SAN, algoritmo",
        mac: "Búsqueda de dirección MAC: identificación de fabricante OUI, detección de VM, clasificación unicast/multicast",
        exif: "Extracción de metadatos EXIF de imágenes: coordenadas GPS, modelo de cámara, fecha/hora de captura, detección de software",
        geoint: "Guía de inteligencia de geolocalización: marcadores visuales para identificación de regiones — señales viales, arquitectura, vegetación, paisaje",
      },
      checkShortDescs: {
        ip: "Geolocalización, proveedor, listas negras",
        wallet: "Transacciones, mixers, sanciones",
        email: "Filtraciones, cuentas vinculadas",
        phone: "Operador, región, calificación de spam",
        domain: "WHOIS, DNS, reputación",
        url: "Malware, phishing, redirecciones",
        bot: "Validez, permisos, seguridad",
        cve: "Vulnerabilidades, CVSS, recomendaciones",
        hash: "Malware, firmas, reputación",
        username: "Perfiles, redes sociales, filtraciones",
        card: "Banco, tipo de tarjeta, país",
        password: "Fortaleza, filtraciones, tiempo de descifrado",
        dns: "Registros, SPF, DMARC, DNSSEC",
        ssl: "Certificado, emisor, HSTS",
        mac: "Fabricante, tipo de dispositivo, VM",
        exif: "GPS, cámara, fecha, software",
        geoint: "Regiones, señales, arquitectura, flora",
      },
      services: {
        ip: {
          geolocation: "Geolocalización",
          geolocationDesc: "País, ciudad, coordenadas",
          ispInfo: "ISP Info",
          ispInfoDesc: "Proveedor, ASN, organización",
          proxyVpn: "Proxy/VPN",
          proxyVpnDesc: "Detección de proxy y VPN",
          blacklists: "Listas negras",
          blacklistsDesc: "Verificación de listas de spam",
        },
        wallet: {
          patternAnalysis: "Análisis de patrones",
          patternAnalysisDesc: "Análisis de formato de dirección",
          mixerDetection: "Detección de mixers",
          mixerDetectionDesc: "Detección de Tornado Cash y más",
          multiChain: "Multi-Chain",
          multiChainDesc: "ETH, BTC, TRX, SOL, LTC, XRP, DOGE",
          exchangeUid: "Exchange UID",
          exchangeUidDesc: "Verificación Bybit, Binance UID",
        },
        email: {
          domainCheck: "Verificación de dominio",
          domainCheckDesc: "Validación MX y dominio",
          disposable: "Desechable",
          disposableDesc: "Detección de email temporal",
          breachCheck: "Verificación de filtración",
          breachCheckDesc: "Verificación de filtraciones de datos",
          osintScan: "Escaneo OSINT",
          osintScanDesc: "Búsqueda de cuentas vinculadas",
        },
        phone: {
          countryCode: "Código de país",
          countryCodeDesc: "Identificación de país por código",
          carrierId: "ID de operador",
          carrierIdDesc: "Identificación de operador",
          formatCheck: "Verificación de formato",
          formatCheckDesc: "Validación de formato de número",
          typeDetection: "Detección de tipo",
          typeDetectionDesc: "Móvil / fijo",
        },
        domain: {
          tldAnalysis: "Análisis TLD",
          tldAnalysisDesc: "Análisis de zona de dominio",
          typosquatting: "Typosquatting",
          typosquattingDesc: "Detección de dominios similares",
          patterns: "Patrones",
          patternsDesc: "Patrones sospechosos en el nombre",
          reputation: "Reputación",
          reputationDesc: "Verificación de reputación",
        },
        url: {
          protocol: "Protocolo",
          protocolDesc: "Análisis de protocolo HTTP/HTTPS",
          shorteners: "Acortadores",
          shortenersDesc: "Detección de bit.ly, t.co y más",
          phishing: "Phishing",
          phishingDesc: "Detección de URL de phishing",
          redirectScan: "Escaneo de redirección",
          redirectScanDesc: "Análisis de redirecciones",
        },
        bot: {
          tokenVerify: "Verificar token",
          tokenVerifyDesc: "Verificación de validez del token",
          botInfo: "Info del bot",
          botInfoDesc: "Username, nombre, ID del bot",
          permissions: "Permisos",
          permissionsDesc: "Derechos de acceso a grupos",
          capabilities: "Capacidades",
          capabilitiesDesc: "Inline, WebApp, negocios",
        },
        cve: {
          nvdLookup: "Búsqueda NVD",
          nvdLookupDesc: "Búsqueda en base NVD NIST",
          cvssScore: "Puntuación CVSS",
          cvssScoreDesc: "Evaluación de criticidad",
          cisaKev: "CISA KEV",
          cisaKevDesc: "Catálogo de vulnerabilidades activas",
          recommendations: "Recomendaciones",
          recommendationsDesc: "Recomendaciones de corrección",
        },
        hash: {
          malwareBazaar: "MalwareBazaar",
          malwareBazaarDesc: "Base de archivos maliciosos",
          urlhaus: "URLhaus",
          urlhausDesc: "Verificación de asociaciones URL",
          virusTotal: "VirusTotal",
          virusTotalDesc: "Multi-escáner antivirus",
          signatureMatch: "Coincidencia de firma",
          signatureMatchDesc: "Búsqueda de firmas conocidas",
        },
        username: {
          githubProfile: "Perfil de GitHub",
          githubProfileDesc: "Perfil y repositorios",
          socialMedia: "Redes sociales",
          socialMediaDesc: "Redes sociales",
          forums: "Foros",
          forumsDesc: "Foros y comunidades",
          dataBreaches: "Filtraciones de datos",
          dataBreachesDesc: "Verificación de filtraciones",
        },
        card: {
          binLookup: "Búsqueda BIN",
          binLookupDesc: "Información del número BIN",
          bankInfo: "Info del banco",
          bankInfoDesc: "Banco emisor de la tarjeta",
          cardType: "Tipo de tarjeta",
          cardTypeDesc: "Débito/crédito",
          country: "País",
          countryDesc: "País de emisión",
        },
        password: {
          entropyCalc: "Entropía",
          entropyCalcDesc: "Cálculo de fortaleza en bits",
          breachCheck: "Verificación de filtraciones",
          breachCheckDesc: "Búsqueda en base HIBP",
          patternDetect: "Patrones",
          patternDetectDesc: "Secuencias de teclado, repeticiones",
          crackTime: "Tiempo de descifrado",
          crackTimeDesc: "Estimación online/offline",
        },
        dns: {
          aRecords: "Registros A/AAAA",
          aRecordsDesc: "Resolución de direcciones IP",
          mxRecords: "Registros MX",
          mxRecordsDesc: "Configuración de servidores de correo",
          spfDmarc: "SPF/DMARC",
          spfDmarcDesc: "Autenticación de correo",
          dnssec: "DNSSEC",
          dnssecDesc: "Extensiones de seguridad DNS",
        },
        ssl: {
          certValidity: "Certificado",
          certValidityDesc: "Verificación de validez",
          issuerCheck: "Emisor",
          issuerCheckDesc: "Autoridad de certificación",
          hstsCheck: "HSTS",
          hstsCheckDesc: "Política de seguridad de transporte",
          sanAnalysis: "Dominios SAN",
          sanAnalysisDesc: "Nombres alternativos del sujeto",
        },
        mac: {
          ouiLookup: "Búsqueda OUI",
          ouiLookupDesc: "Identificador de fabricante",
          vendorId: "Fabricante",
          vendorIdDesc: "Fabricante del dispositivo",
          vmDetect: "Detección VM",
          vmDetectDesc: "Verificación de máquina virtual",
          typeAnalysis: "Tipo",
          typeAnalysisDesc: "Análisis unicast/multicast",
        },
        exif: {
          gpsData: "Datos GPS",
          gpsDataDesc: "Coordenadas de ubicación",
          cameraInfo: "Cámara",
          cameraInfoDesc: "Modelo y parámetros",
          dateTime: "Fecha/Hora",
          dateTimeDesc: "Hora de captura",
          software: "Software",
          softwareDesc: "Software de edición",
        },
        geoint: {
          regionHints: "Pistas de región",
          regionHintsDesc: "Identificación de lugar",
          roadSigns: "Señales de tráfico",
          roadSignsDesc: "Análisis de señales",
          architecture: "Arquitectura",
          architectureDesc: "Estilo de edificios",
          vegetation: "Vegetación",
          vegetationDesc: "Flora y paisaje",
        },
      },
      bulkMode: "Modo masivo",
      singleMode: "Modo individual",
      bulkPlaceholder: "Ingrese valores (uno por línea, máx. 20)",
      bulkMax: "Máximo 20 valores a la vez",
      bulkComplete: "Verificación masiva completada",
      bulkChecked: "Verificados {count} objetos",
      limitReachedTitle: "Límite alcanzado",
      limitReachedDesc: "Sus solicitudes gratuitas se han agotado. Elija un plan para continuar.",
      enterValueError: "Ingrese un valor para verificar",
      checkError: "No se pudo realizar la verificación",
      resultCopied: "¡Copiado!",
      resultCopiedDesc: "Resultado de verificación copiado al portapapeles",
      copyFailed: "No se pudo copiar",
      requestSent: "¡Solicitud enviada!",
      requestSentDesc: "Solicitud #{id} creada. Espere confirmación del administrador.",
      enterTxHash: "Ingrese el TX Hash de la transacción",
      paymentAddress: "Dirección de pago (TRC20 USDT)",
      txHashLabel: "TX Hash",
      txHashPlaceholder: "Ingrese el TX Hash de la transacción...",
      submitRequestBtn: "Enviar solicitud",
      requestWillBeSent: "La solicitud será enviada al administrador en Telegram para confirmación",
      keyboardShortcuts: "Atajos de teclado",
      requestsRemaining: "Solicitudes restantes",
      statistics: "Estadísticas",
      checks: "Verificaciones",
      checksToday: "Hoy",
      threats: "Amenazas",
      recentChecksLabel: "Verificaciones recientes",
      systemLoading: "Cargando sistema...",
      systemActive: "Sistema activo",
      checksRemaining: "Verificaciones restantes",
      whatIsAnalyzed: "Qué se analiza",
      checkProgress: "Progreso de verificación...",
      scanInProgress: "Escaneo en progreso...",
      bulkScan: "Escaneo masivo",
      scan: "Escanear",
      profile: "Perfil",
      subscription: "Suscripción",
      quickActions: "Acciones rápidas",
      repeatLastChecks: "Repita las últimas verificaciones con un clic",
      all: "Todos",
      enabled: "Activado",
      disabled: "Desactivado",
      values: "valores",
      securityScanner: "Security Scanner",
      selectTypeAndEnter: "Seleccione el tipo de verificación e ingrese los datos para el análisis",
      online: "En línea",
      botSyncOk: "Bot sync OK",
      checkPlaceholders: {
        ip: "8.8.8.8",
        wallet: "0x1234...abcd",
        email: "user@example.com",
        phone: "+380501234567",
        domain: "example.com",
        url: "https://example.com/path",
        bot: "123456789:ABC-DEF...",
        cve: "CVE-2024-1234",
        hash: "d41d8cd98f00b204e9800998ecf8427e",
        username: "johndoe",
        card: "411111",
        password: "MyP@ssw0rd!",
        dns: "example.com",
        ssl: "example.com",
        mac: "AA:BB:CC:DD:EE:FF",
        exif: "Upload photo",
        geoint: "Select region",
      },
      checkLabels: {
        ip: "IP/GEO",
        wallet: "Crypto Wallet",
        email: "Email OSINT",
        phone: "Buscar Teléfono",
        domain: "Intel de Dominio",
        url: "Escáner URL",
        bot: "Token de Bot",
        cve: "Escaneo CVE",
        hash: "Verificar Hash",
        username: "OSINT Usuario",
        card: "BIN Tarjeta",
        password: "Contraseña",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
    },
    account: {
      title: "Cuenta",
      profile: "Perfil",
      settings: "Configuración",
      telegramId: "Telegram ID",
      username: "Nombre de usuario",
      tier: "Nivel",
      requestsLeft: "Solicitudes restantes",
      streak: "Racha",
      streakDays: "Días consecutivos",
      language: "Idioma",
      notifications: "Notificaciones",
      sessions: "Sesiones",
      security: "Seguridad",
      syncInfo: "Este perfil está sincronizado entre el bot y el sitio web",
      editProfile: "Editar perfil",
      changePassword: "Cambiar contraseña",
      totalChecks: "Total de verificaciones",
      activeMonitors: "Monitores activos",
      achievements: "Logros",
      mostUsedTypes: "Tipos más usados",
      emailNotifications: "Notificaciones por email",
      emailNotificationsDesc: "Por correo",
      telegramNotifications: "Telegram",
      telegramNotificationsDesc: "Mensajes",
      threatAlerts: "Amenazas",
      threatAlertsDesc: "Alertas instantáneas",
      updateNotifications: "Actualizaciones",
      updateNotificationsDesc: "Nuevas funciones",
      activeSessions: "Sesiones activas",
      currentSession: "Sesión actual",
      lastActive: "Último acceso",
      riskHunter: "Risk Hunter",
      riskHunterDesc: "10 verificaciones",
      scamSlayer: "Scam Slayer",
      scamSlayerDesc: "50 verificaciones",
      streakMaster: "Streak Master",
      streakMasterDesc: "7 días consecutivos",
      referralKing: "Referral King",
      referralKingDesc: "5 referidos",
      completed: "Listo",
      interfaceLanguage: "Idioma de interfaz",
      chooseLanguage: "Elija un idioma conveniente",
      apiKey: "Clave API",
      forIntegration: "Para integración",
      upgradeForApi: "Actualice para API",
      apiAvailable: "API disponible",
      copyKey: "Copiar",
      keyCopied: "¡Copiado!",
      regenerateKey: "Regenerar",
      apiKeyDesc: "Use esta clave para acceder a la API de DARKSHARE",
      subscriptionTitle: "Suscripción",
      currentPlan: "Plan actual",
      basicPlan: "Plan básico",
      professionalPlan: "Plan profesional",
      corporatePlan: "Plan corporativo",
      upgradePlan: "Mejorar plan",
      requests: "Solicitudes",
      remaining: "Restantes",
      lastLogin: "Último acceso",
      sessionsManage: "Sesiones",
      manage: "Gestionar",
      referrals: "Referidos",
      top: "Top",
      ref: "Ref",
      sessionDeleted: "Sesión terminada",
      sessionDeleteError: "Error al terminar sesión",
      settingsSaved: "Configuración guardada",
      settingsSaveError: "Error al guardar configuración",
      apiKeyRegenerated: "Clave API regenerada",
      apiKeyRegenerateError: "Error al regenerar clave",
      active: "Activa",
      connected: "Conectado",
      deleteAllSessions: "Eliminar todas las demás sesiones",
      allSessionsDeleted: "Todas las demás sesiones eliminadas",
      allSessionsDeleteError: "Error al eliminar sesiones",
      twoFactorAuth: "Autenticación de dos factores",
      twoFactorDesc: "Agrega seguridad adicional a tu cuenta con TOTP",
      twoFactorEnabled: "2FA activado",
      twoFactorDisabled: "2FA desactivado",
      twoFactorSetup: "Configurar 2FA",
      twoFactorScanQR: "Escanea el código QR con tu aplicación de autenticación",
      twoFactorManualKey: "O introduce esta clave manualmente",
      twoFactorEnterCode: "Introduce el código de verificación",
      twoFactorVerify: "Verificar y activar",
      twoFactorDisable: "Desactivar 2FA",
      twoFactorEnable: "Activar 2FA",
      twoFactorSuccess: "Autenticación de dos factores activada",
      twoFactorDisableSuccess: "Autenticación de dos factores desactivada",
      twoFactorError: "Error al configurar 2FA",
      twoFactorInvalidCode: "Código de verificación inválido",
      twoFactorRequired: "Se requiere autenticación de dos factores",
      twoFactorLoginDesc: "Introduce el código de tu aplicación de autenticación",
      activityHeatmap: "Mapa de actividad",
      activityLast30Days: "Últimos 30 días",
      noActivity: "Sin actividad",
      scans: "escaneos",
      securityLevel: "Nivel de seguridad",
      levelBeginner: "Principiante",
      levelAnalyst: "Analista",
      levelExpert: "Experto",
      levelElite: "Élite",
      pushNotifications: "Notificaciones push",
      pushNotificationsDesc: "Recibir notificaciones del navegador para alertas",
      pushEnabled: "Notificaciones push activadas",
      pushDisabled: "Notificaciones push desactivadas",
      pushNotSupported: "Las notificaciones push no son compatibles con este navegador",
      pushPermissionDenied: "Permiso de notificación denegado",
      appInfo: "Información de la app",
      appVersion: "Versión",
      cacheSize: "Tamaño de caché",
      lastSync: "Última sincronización",
      calculating: "Calculando...",
    },
    landing: {
      hero: {
        badge: "{N}+ fuentes OSINT en vivo · 14 bases de filtraciones · sin registro",
        title: "¿Te hackearon? ¿Es una estafa?",
        titleHighlight: "Descúbrelo en segundos.",
        description: "Pega un email, teléfono, usuario, wallet, dominio o IP y obtén una puntuación de riesgo 0–100 en segundos a través de {N}+ fuentes OSINT y 14 bases de filtraciones. Sin cuenta, sin relleno — hallazgos reales.",
      },
      features: {
        title: "Características",
        protection: "Protección completa",
        modules: "10 módulos",
        modulesDesc: "IP, Cartera, Email, Teléfono, Dominio, URL, CVE, Hash, Usuario, Bot",
        instant: "Verificación instantánea",
        realTimeAnalysis: "Análisis de amenazas en tiempo real",
        resultInSeconds: "Resultado en segundos",
      },
      stats: {
        users: "Usuarios",
        monitors: "Monitores",
        threats: "Amenazas",
        today: "Hoy",
      },
      cta: {
        webDashboard: "Panel web",
        telegramBot: "Bot de Telegram",
        getStarted: "Comenzar",
        freeStart: "Comenzar gratis",
        apiIntegration: "Integración API",
      },
      activity: "Actividad en vivo",
      topHunters: "Top cazadores",
      realtime: "Tiempo real",
      trusted: "Confianza de profesionales",
      todayDetected: {
        title: "Detectado hoy",
        walletsHighRisk: "billeteras con alto riesgo",
        domainsComplaints: "dominios con quejas",
        phonesMatches: "teléfonos con coincidencias repetidas",
        cta: "Verifica antes de transferir",
      },
      whenToUse: {
        badge: "Cuándo usar",
        title: "Verifica antes de actuar",
        subtitle: "Usa DARKSHARE en momentos clave para protegerte del fraude y las pérdidas financieras",
        cryptoTitle: "Antes de transferir cripto",
        cryptoDesc: "Verifica la billetera del destinatario en busca de vínculos con mixers, listas de sanciones y actividad sospechosa",
        telegramTitle: "Antes de comprar en Telegram",
        telegramDesc: "Verifica la cuenta del vendedor, teléfono y dominio antes de pagar por bienes o servicios vía Telegram",
        investTitle: "Antes de invertir",
        investDesc: "Analiza el dominio del proyecto, billeteras del equipo y emails para detectar posibles estafas o esquemas piramidales",
        partnerTitle: "Antes de nueva asociación",
        partnerDesc: "Realiza una verificación completa del dominio, email y huella digital del nuevo socio antes de firmar un acuerdo",
      },
    },
    monitoring: {
      title: "Monitoreo",
      activeMonitors: "Monitores activos",
      addMonitor: "Añadir monitor",
      noMonitors: "Sin monitores activos",
      noMonitorsHint: "Añade un objeto para rastrear cambios",
      lastCheck: "Última verificación",
      status: {
        active: "Activo",
        paused: "Pausado",
      },
      alertsThisWeek: "Alertas esta semana",
      lastAlert: "Última alerta",
      delete: "Eliminar",
      howItWorks: "¿Cómo funciona el monitoreo?",
      learnAbout: "Aprende sobre las características",
      riskTrendUp: "Aumentó",
      riskTrendDown: "Disminuyó",
      riskTrendStable: "Estable",
      totalMonitors: "Monitores activos",
      alertsTotal: "Alertas esta semana",
      lastAlertLabel: "Última alerta",
      addNewMonitor: "Añadir nuevo monitor",
      addObjectPlaceholder: "Ingrese valor...",
      selectType: "Seleccionar tipo",
      addButton: "Añadir",
      monitorCreated: "Monitor creado",
      monitorCreatedDesc: "Objeto añadido al monitoreo",
      monitorError: "Error",
      monitorErrorDesc: "No se pudo crear el monitor",
      deleted: "Eliminado",
      deletedDesc: "Monitor eliminado",
      enterValueError: "Ingrese un valor para monitorear",
      monitoring247: "Verificaciones automáticas",
      monitoring247Desc: "El sistema verifica automáticamente los objetos añadidos cada 5 minutos para cambios en el nivel de riesgo.",
      instantAlerts: "Notificaciones instantáneas",
      instantAlertsDesc: "Cuando cambie el nivel de riesgo, recibirá una notificación en Telegram y por email.",
      riskTracking: "Seguimiento de tendencias",
      riskTrackingDesc: "Rastree cómo cambia el nivel de riesgo de los objetos con el tiempo para tomar decisiones.",
      dataSecurity: "Seguridad de datos",
      dataSecurityDesc: "Todos los datos de monitoreo se almacenan cifrados e inaccesibles para terceros.",
      typeIp: "Dirección IP",
      typeWallet: "Billetera",
      typeEmail: "Email",
      typePhone: "Teléfono",
      typeDomain: "Dominio",
      typeUrl: "URL",
      typeBot: "Bot de Telegram",
      typeCve: "CVE",
      typeHash: "Hash de archivo",
      typeUsername: "Nombre de usuario",
      typeCard: "BIN de tarjeta",
      typePassword: "Contraseña",
      typeDns: "Registro DNS",
      typeSsl: "Certificado SSL",
      typeMac: "Dirección MAC",
    },
    history: {
      title: "Historial",
      noHistory: "Sin historial aún",
      filter: "Filtrar",
      all: "Todo",
      today: "Hoy",
      thisWeek: "Esta semana",
      thisMonth: "Este mes",
      exportCsv: "Exportar CSV",
      exportJson: "Exportar JSON",
      viewReport: "Ver informe",
      totalChecks: "Total de verificaciones",
      thisWeekChecks: "Esta semana",
      criticalRisks: "Riesgos críticos",
      pdfDownloaded: "PDF descargados",
      searchPlaceholder: "Buscar por objetivo...",
      allTime: "Todo el tiempo",
      loadingHistory: "Cargando historial...",
      nothingFound: "Nada encontrado",
      changeFilters: "Intente cambiar los filtros o la búsqueda",
      clearFilters: "Limpiar filtros",
      emptyHistory: "Historial vacío",
      emptyHistoryHint: "Realice su primera verificación para ver resultados aquí",
      startChecking: "Comenzar verificación",
      showingResults: "Mostrando {filtered} de {total} registros",
      newCheck: "Nueva verificación",
      copied: "Copiado",
      copiedDesc: "Objetivo copiado al portapapeles",
      copyError: "No se pudo copiar",
      riskAll: "Todos",
      riskLow: "Bajo",
      riskMedium: "Medio",
      riskHigh: "Alto",
      riskCritical: "Crítico",
    },
    referral: {
      title: "Programa de referidos",
      yourCode: "Tu código",
      yourLink: "Tu enlace",
      referralsCount: "Referidos",
      earnings: "Ganancias",
      invite: "¡Invita amigos y gana bonos!",
      howItWorks: "Cómo funciona",
      copyLink: "Copiar enlace",
      shareWith: "Compartir con",
      rewards: "Recompensas",
      pending: "Pendiente",
      shareMessage: "¡Únete a DARKSHARE - el mejor servicio OSINT! Usa mi código {code} para obtener bonos!",
      codeCopied: "¡Copiado!",
      codeCopiedDesc: "Código de referido copiado al portapapeles",
      linkCopied: "¡Copiado!",
      linkCopiedDesc: "Enlace de referido copiado al portapapeles",
      copyErrorTitle: "Error al copiar",
      copyErrorDesc: "No se pudo copiar el código. Inténtelo de nuevo.",
      totalReferrals: "Invitados",
      totalBonus: "Ganado",
      pendingBonusLabel: "Pendiente",
      earnedRequests: "solicitudes",
      starterBonus: "+5 solicitudes",
      activeBonus: "+10 solicitudes + 5% descuento",
      ambassadorBonus: "+30 solicitudes + 10% descuento",
      eliteBonus: "Solicitudes ilimitadas + 20% descuento",
      noReferrals: "Aún no hay referidos",
      inviteFriendsHint: "Comparta su código de referido con amigos y obtenga bonos por cada usuario invitado",
      yourReferrals: "Usuarios invitados",
      joined: "Se unió",
      referralLink: "Enlace de referido",
      referralProgram: "Programa de referidos",
      inviteFriendsDesc: "Invita amigos y obtén bonos",
      yourRefCode: "Tu código de referido",
      rewardLevels: "Niveles de recompensa",
      current: "Actual",
      bonus: "Bono",
      waiting: "Esperando",
      referralsLabel: "referidos",
      howItWorksTitle: "¿Cómo funciona?",
      step1: "Comparte tu código o enlace de referido con amigos",
      step2: "Cuando un amigo se registra con tu código, obtiene +5 solicitudes gratis",
      step3: "Obtienes +3 solicitudes por cada usuario invitado",
      step4: "Alcanza nuevos niveles para obtener mayores bonos y descuentos",
      invitedUsers: "Usuarios invitados",
      copied: "Copiado",
      copyBtn: "Copiar",
      reversh: {
        title: "Programa de socios Reversh",
        description: "Gana hasta el 70% de los clientes atraídos",
        name: "Tu nombre",
        phone: "Número de teléfono",
        email: "Email",
        method: "¿Cómo planeas atraer clientes?",
        volume: "Volumen mensual esperado",
        submit: "Enviar solicitud",
        success: "¡Solicitud enviada!",
        successDesc: "Nuestro equipo se pondrá en contacto contigo pronto",
      },
    },
    time: {
      justNow: "ahora mismo",
      minutesAgo: "min atrás",
      hoursAgo: "h atrás",
      daysAgo: "d atrás",
      waiting: "Esperando",
    },
    errors: {
      networkError: "Error de red. Inténtalo de nuevo.",
      unauthorized: "Inicia sesión para continuar.",
      notFound: "No encontrado",
      serverError: "Servicio temporalmente no disponible. Inténtalo en un minuto.",
      invalidInput: "Entrada inválida",
      limitReached: "Límite diario de escaneos gratuitos alcanzado. Inicia sesión para más.",
      detectFormat: "No se pudo detectar el formato. Introduce un email, teléfono, usuario, dominio, IP o wallet.",
      parseResponse: "No se pudo procesar la respuesta del servidor.",
      quickCheckFailed: "El escaneo falló. Inténtalo de nuevo.",
    },
    footer: {
      description: "Plataforma profesional para inteligencia OSINT y análisis de amenazas cibernéticas. Recopilación segura y ética de datos públicos.",
      legal: "Legal",
      termsOfService: "Términos de servicio",
      privacyPolicy: "Política de privacidad",
      contact: "Contacto",
      disclaimer: "Aviso legal",
      disclaimerText: "DARKSHARE proporciona herramientas OSINT exclusivamente para fines legítimos de ciberseguridad. Los usuarios son responsables del cumplimiento de las leyes locales. Solo recopilamos información disponible públicamente.",
      allRightsReserved: "Todos los derechos reservados.",
      terms: "Términos",
      privacy: "Privacidad",
      systemsOnline: "Sistemas en línea",
    },
    mobile: {
      home: "Inicio",
      checks: "Verificaciones",
      checksToday: "Hoy",
      history: "Historial",
      monitoring: "Monitoreo",
      referrals: "Referidos",
      profile: "Perfil",
      pricing: "Precios",
      signInTelegram: "Iniciar sesión con Telegram",
      telegramBot: "Telegram Bot",
      logout: "Cerrar sesión",
    },
    threatFeed: {
      title: "Feed de Amenazas",
      subtitle: "CVEs y amenazas cibernéticas en tiempo real",
      autoRefresh: "Actualización cada 5 min",
      threatsCount: "amenazas",
      typeCve: "CVE",
      typeMalware: "Malware",
      typePhishing: "Phishing",
      typeBotnet: "Botnet",
      typeRansomware: "Ransomware",
      typeApt: "APT",
    },
    support: {
      title: "Contactar Soporte",
      subtitle: "Tiene una pregunta o necesita ayuda? Envie un mensaje.",
      contactInfo: "Informacion de Contacto",
      email: "Email de Soporte",
      formTitle: "Enviar Solicitud",
      nameLabel: "Su Nombre",
      namePlaceholder: "Ingrese su nombre",
      contactLabel: "Telefono / Telegram / Email",
      contactPlaceholder: "Como podemos contactarlo?",
      messageLabel: "Mensaje",
      messagePlaceholder: "Describa su problema o pregunta...",
      sent: "Solicitud Enviada",
      sentDesc: "Nuestro equipo revisara su solicitud y le contactara pronto.",
    },
    chat: {
      title: "Chat comunitario",
      subtitle: "Discute riesgos de seguridad con otros usuarios",
      empty: "No hay mensajes todavia. Inicia la conversacion!",
      placeholder: "Escribe un mensaje...",
    },
  },
  de: {
    nav: {
      dashboard: "Dashboard",
      history: "Verlauf",
      monitoring: "Überwachung",
      referral: "Empfehlungen",
      pricing: "Preise",
      account: "Konto",
      support: "Support",
      apiDocs: "API Doku",
      teams: "Teams",
      widget: "Widget",
      chat: "Chat",
      guide: "Anleitung",
      exif: "EXIF-Metadaten",
      geoint: "GEOINT",
      vpn: "VPN",
    },
    common: {
      loading: "Laden...",
      error: "Fehler",
      success: "Erfolg",
      cancel: "Abbrechen",
      back: "Zurück",
      submit: "Absenden",
      save: "Speichern",
      delete: "Löschen",
      search: "Suchen",
      close: "Schließen",
      copy: "Kopieren",
      copied: "Kopiert!",
      viewAll: "Alle anzeigen",
      learnMore: "Mehr erfahren",
      comingSoon: "Demnächst",
      or: "oder",
    },
    auth: {
      login: "Anmelden",
      logout: "Abmelden",
      welcome: "Willkommen",
      signIn: "Einloggen",
      signInWith: "Anmelden mit",
      signInTelegram: "Mit Telegram anmelden",
      signInGoogle: "Mit Google anmelden",
      noAccount: "Kein Konto?",
      createAccount: "Konto erstellen",
      loginTitle: "Konto-Login",
      loginSubtitle: "Autorisieren Sie sich über Telegram für den Zugriff",
      protectFrom: "Schützen Sie sich vor",
      cyberThreats: "Cyber-Bedrohungen",
      loginSuccess: "Anmeldung erfolgreich",
      loginError: "Anmeldefehler",
      loginDescription: "Melden Sie sich für Ihr Sicherheits-Dashboard an",
      riskPlatform: "Risikointelligenz-Plattform",
      initSecure: "Sichere Verbindung wird hergestellt...",
      telegramFailed: "Telegram-Authentifizierung fehlgeschlagen",
    },
    pricing: {
      title: "Preispläne",
      subtitle: "Wählen Sie den Plan, der zu Ihnen passt",
      plans: "Pläne",
      features: "Funktionen",
      subscribe: "Abonnieren",
      free: "Kostenlos",
      pro: "Pro ($10)",
      enterprise: `Enterprise (${monthlyPlanUsd("ENTERPRISE")})`,
      monthly: "Monatlich",
      yearly: "Jährlich",
      popular: "Beliebteste",
      savePercent: "20% sparen",
      currentPlan: "Aktueller Plan",
      upgrade: "Upgrade",
      requestsPerDay: "Anfragen/Tag",
      unlimitedRequests: "Unbegrenzte Anfragen",
      allModules: "Alle Module",
      prioritySupport: "Prioritäts-Support",
      apiAccess: "API-Zugang",
      customIntegrations: "Individuelle Integrationen",
      paymentUSDT: "Krypto-Zahlung",
      forBeginners: "Für Anfänger",
      forProfessionals: "Für Profis",
      forTeams: "Für Teams und Unternehmen",
      perMonth: "/Monat",
      perYear: "/Jahr",
      startFree: "Kostenlos starten",
      payAmount: "Bezahlen",
      submitApplication: "Antrag einreichen für",
      applicationSent: "Antrag eingereicht!",
      applicationSentDesc: "Der Administrator wird Ihre Zahlung in Kürze überprüfen",
      paymentNote: "Zahlung mit Kryptowährung. Der Antrag wird zur Bestätigung an den Administrator gesendet.",
      tronNetwork: "TRON Network",
      instantProcessing: "Sofortige Verarbeitung",
      selectNetwork: "Netzwerk auswählen",
      tonDiscount: "TON-Rabatt",
      yearlySubscription: "Jahresabonnement",
      monthlySubscription: "Monatsabonnement",
      addressCopied: "Kopiert!",
      addressCopiedDesc: "Wallet-Adresse in die Zwischenablage kopiert",
      copyError: "Fehler",
      copyErrorDesc: "Adresse konnte nicht kopiert werden",
      enterTxHash: "TX Hash der Transaktion eingeben",
      txHashOptional: "TX Hash (optional)",
      txHashPlaceholder: "TX Hash der Transaktion eingeben...",
      planLabel: "Plan",
      checksPerDay15: `${PLAN_DAILY_CHECKS.FREE} Prüfung pro Tag + ${SIGNUP_BONUS_CHECKS} Bonus bei Anmeldung`,
      basicAnalysis: "Grundlegende Risikoanalyse",
      telegramBotAccess: "Telegram-Bot-Zugang",
      checkHistory: "Prüfungsverlauf",
      checksPerDay100: `${PLAN_DAILY_CHECKS.PRO} Prüfungen pro Tag`,
      aiAnalysis: "Erweiterte KI-Analyse",
      pdfReports: "PDF-Berichte mit QR-Code",
      realTimeMonitoring: "Echtzeit-Überwachung",
      apiBeta: "API-Zugang (Beta)",
      unlimitedChecks: "Unbegrenzte Prüfungen",
      fullApiAccess: "Voller API-Zugang",
      support247: "Dedizierter 24/7-Support",
      customReports: "Benutzerdefinierte Berichte",
      whiteLabelIntegration: "White-Label-Integration",
      slaGuarantees: "SLA-Garantien",
      teamAccess: "Team-Zugang",
      forGroups: "Für kollaborative Teams",
      newLabel: "Neu",
      groupsAllEnterprise: "Alle Enterprise-Funktionen inklusive",
      groupsTeamMembers: "Bis zu 10 Teammitglieder",
      groupsSharedReports: "Gemeinsame Berichtsbibliothek",
      groupsTeamDashboard: "Team-Analyse-Dashboard",
      groupsRoleManagement: "Rollenbasierte Zugriffskontrolle",
      groupsCentralBilling: "Zentralisierte Abrechnung",
      groupsActivityLog: "Team-Aktivitätsprotokoll",
      promoCode: "Promo-Code",
      promoApplied: "Promo-Code angewendet!",
      cryptoPayOpened: "Crypto Pay geöffnet",
      cryptoPayDesc: "Schließen Sie die Zahlung in CryptoBot ab. Ihr Plan wird automatisch aktiviert.",
      promoInvalid: "Ungültiger Promo-Code",
      promoAppliedLabel: "Rabatt angewendet",
      apply: "Anwenden",
      uploadScreenshot: "Zahlungsbeleg hochladen",
      chooseFile: "Datei auswählen...",
      timerExpired: "Sitzung abgelaufen",
      timerExpiredDesc: "Bitte öffnen Sie das Zahlungsfenster erneut",
      enterTxOrScreenshot: "TX Hash eingeben oder Screenshot hochladen",
      expired: "Abgelaufen",
      selectPaymentMethod: "Zahlungsmethode wählen",
      cardPaymentDesc: "Zahlen Sie mit jeder Visa/Mastercard. Betrag in UAH, Ihre Bank konvertiert automatisch.",
      bankConversionNote: "Der Betrag ist in ukrainischen Hrywnja (UAH). Ihre Bank konvertiert automatisch von Ihrer Währung zum aktuellen Wechselkurs.",
      payWithGooglePay: "Mit Google Pay bezahlen",
      payWithApplePay: "Mit Apple Pay bezahlen",
      payWithCryptoPay: "Mit Crypto Pay bezahlen",
      cryptoPayNote: "Zahlen Sie mit jeder Kryptowährung über Telegram @CryptoBot",
      cryptoPaySecure: "Sichere Zahlung über Telegram CryptoBot",
      payWithCard: "Mit Google Pay / Apple Pay bezahlen",
      recommended: "Empfohlen",
      payWithStars: "Mit Telegram Stars bezahlen",
      starsNote: "Mit Stars in Telegram bezahlen",
      starsOfficialPayment: "Offizielle Telegram-Zahlung",
      starsRedirectNote: "Sie werden zu unserem Telegram-Bot weitergeleitet, um die Zahlung mit Stars abzuschließen",
      starsSecure: "Sichere Zahlung über Telegram Stars",
      continue: "Weiter",
      totalAmount: "Gesamt",
    },
    dashboard: {
      title: "Dashboard",
      subtitle: "Risiko-Intelligenz-Plattform",
      checkTypes: {
        ip: "IP/GEO",
        wallet: "Krypto-Wallet",
        email: "E-Mail",
        phone: "Telefon",
        domain: "Domain",
        url: "URL",
        cve: "CVE",
        hash: "Hash",
        username: "Benutzername",
        bot: "Bot Token",
        card: "Card BIN",
        password: "Passwort",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
      riskLevels: {
        low: "Niedrig",
        medium: "Mittel",
        high: "Hoch",
        critical: "Kritisch",
      },
      recentChecks: "Letzte Prüfungen",
      noChecks: "Noch keine Prüfungen",
      runCheck: "Prüfung starten",
      analyzing: "Analysiere...",
      results: "Ergebnisse",
      riskScore: "Risikobewertung",
      findings: "Erkenntnisse",
      sources: "Quellen",
      downloadPdf: "PDF herunterladen",
      addToMonitor: "Zur Überwachung hinzufügen",
      newCheck: "Neue Prüfung",
      selectModule: "Modul auswählen",
      checkDescriptions: {
        ip: "IP-Adressanalyse über ip-api.com zur Geolokalisierung, ISP-Anbieter-Identifikation und VPN/Proxy-Erkennung",
        wallet: "Krypto-Wallet-Analyse: Adressmuster, Mixer-Erkennung, Unterstützung für ETH/BTC/TRX/SOL/LTC/XRP/DOGE und Bybit/Binance UID",
        email: "E-Mail-OSINT-Analyse: Domain-Validierung, Einweg-Adressen-Erkennung, Datenleck-Prüfung",
        phone: "Telefonnummern-Analyse: Ländercode-Identifikation, Anbieter-Erkennung, Format-Validierung",
        domain: "Domain-Intelligence: TLD-Analyse, Typosquatting-Erkennung, verdächtige Mustererkennung",
        url: "URL-Scanning: Protokollanalyse, Shortener-Erkennung, Phishing-Mustererkennung",
        bot: "Telegram Bot Token-Verifizierung: API-Validierung, Bot-Informationen, Token-Sicherheitsanalyse",
        cve: "CVE-Schwachstellenprüfung über NVD NIST API: CVSS-Scoring, Beschreibung, Empfehlungen, CISA KEV-Katalog",
        hash: "MD5/SHA1/SHA256-Datei-Hash-Prüfung auf Malware über MalwareBazaar, URLhaus, VirusTotal",
        username: "OSINT-Benutzernamen-Suche auf Plattformen: GitHub, soziale Medien, Foren",
        card: "BIN-Validierung der Bankkarte: Ausstellerbank, Kartentyp, Land und Risikoidentifikation",
        password: "Passwortstärke-Analyse: Entropieberechnung, HIBP-Datenbankprüfung, Mustererkennung, Knackzeit-Schätzung",
        dns: "DNS-Eintragsanalyse: A, AAAA, MX, NS, TXT, SPF, DMARC, DNSSEC-Prüfung über Google DNS",
        ssl: "SSL/TLS-Zertifikatsanalyse: Gültigkeit, Aussteller-Prüfung, HSTS, SAN-Domains, Algorithmus",
        mac: "MAC-Adress-Suche: OUI-Hersteller-Identifikation, VM-Erkennung, Unicast/Multicast-Klassifikation",
        exif: "EXIF-Metadaten-Extraktion aus Bildern: GPS-Koordinaten, Kameramodell, Aufnahmedatum, Software-Erkennung",
        geoint: "Geolokalisierungs-Nachschlagewerk: visuelle Marker zur Regionserkennung — Verkehrszeichen, Architektur, Vegetation, Landschaft",
      },
      checkShortDescs: {
        ip: "Geolokalisierung, Anbieter, Blacklists",
        wallet: "Transaktionen, Mixer, Sanktionen",
        email: "Datenlecks, verknüpfte Konten",
        phone: "Anbieter, Region, Spam-Bewertung",
        domain: "WHOIS, DNS, Reputation",
        url: "Malware, Phishing, Weiterleitungen",
        bot: "Gültigkeit, Berechtigungen, Sicherheit",
        cve: "Schwachstellen, CVSS, Empfehlungen",
        hash: "Malware, Signaturen, Reputation",
        username: "Profile, soziale Medien, Lecks",
        card: "Bank, Kartentyp, Land",
        password: "Stärke, Lecks, Knackzeit",
        dns: "Einträge, SPF, DMARC, DNSSEC",
        ssl: "Zertifikat, Aussteller, HSTS",
        mac: "Hersteller, Gerätetyp, VM",
        exif: "GPS, Kamera, Datum, Software",
        geoint: "Regionen, Schilder, Architektur, Flora",
      },
      services: {
        ip: {
          geolocation: "Geolokalisierung",
          geolocationDesc: "Land, Stadt, Koordinaten",
          ispInfo: "ISP Info",
          ispInfoDesc: "Anbieter, ASN, Organisation",
          proxyVpn: "Proxy/VPN",
          proxyVpnDesc: "Proxy- und VPN-Erkennung",
          blacklists: "Blacklists",
          blacklistsDesc: "Spam-Listen-Prüfung",
        },
        wallet: {
          patternAnalysis: "Musteranalyse",
          patternAnalysisDesc: "Adressformat-Analyse",
          mixerDetection: "Mixer-Erkennung",
          mixerDetectionDesc: "Tornado Cash-Erkennung u.a.",
          multiChain: "Multi-Chain",
          multiChainDesc: "ETH, BTC, TRX, SOL, LTC, XRP, DOGE",
          exchangeUid: "Exchange UID",
          exchangeUidDesc: "Bybit, Binance UID-Prüfung",
        },
        email: {
          domainCheck: "Domain-Prüfung",
          domainCheckDesc: "MX- und Domain-Validierung",
          disposable: "Einweg",
          disposableDesc: "Temporäre E-Mail-Erkennung",
          breachCheck: "Leck-Prüfung",
          breachCheckDesc: "Datenleck-Überprüfung",
          osintScan: "OSINT-Scan",
          osintScanDesc: "Verknüpfte Konten-Suche",
        },
        phone: {
          countryCode: "Ländercode",
          countryCodeDesc: "Land-Identifikation nach Code",
          carrierId: "Anbieter-ID",
          carrierIdDesc: "Anbieter-Identifikation",
          formatCheck: "Format-Prüfung",
          formatCheckDesc: "Nummernformat-Validierung",
          typeDetection: "Typ-Erkennung",
          typeDetectionDesc: "Mobil / Festnetz",
        },
        domain: {
          tldAnalysis: "TLD-Analyse",
          tldAnalysisDesc: "Domain-Zonen-Analyse",
          typosquatting: "Typosquatting",
          typosquattingDesc: "Ähnliche Domain-Erkennung",
          patterns: "Muster",
          patternsDesc: "Verdächtige Namensmuster",
          reputation: "Reputation",
          reputationDesc: "Reputations-Prüfung",
        },
        url: {
          protocol: "Protokoll",
          protocolDesc: "HTTP/HTTPS-Protokollanalyse",
          shorteners: "Verkürzer",
          shortenersDesc: "bit.ly, t.co-Erkennung u.a.",
          phishing: "Phishing",
          phishingDesc: "Phishing-URL-Erkennung",
          redirectScan: "Weiterleitungs-Scan",
          redirectScanDesc: "Weiterleitungsanalyse",
        },
        bot: {
          tokenVerify: "Token-Verifizierung",
          tokenVerifyDesc: "Token-Gültigkeitsprüfung",
          botInfo: "Bot-Info",
          botInfoDesc: "Benutzername, Name, Bot-ID",
          permissions: "Berechtigungen",
          permissionsDesc: "Gruppenzugriffsrechte",
          capabilities: "Fähigkeiten",
          capabilitiesDesc: "Inline, WebApp, Business",
        },
        cve: {
          nvdLookup: "NVD-Suche",
          nvdLookupDesc: "NVD NIST-Datenbanksuche",
          cvssScore: "CVSS-Score",
          cvssScoreDesc: "Kritikalitätsbewertung",
          cisaKev: "CISA KEV",
          cisaKevDesc: "Katalog aktiver Schwachstellen",
          recommendations: "Empfehlungen",
          recommendationsDesc: "Behebungsempfehlungen",
        },
        hash: {
          malwareBazaar: "MalwareBazaar",
          malwareBazaarDesc: "Schädliche Datei-Datenbank",
          urlhaus: "URLhaus",
          urlhausDesc: "URL-Assoziations-Prüfung",
          virusTotal: "VirusTotal",
          virusTotalDesc: "Multi-Scanner-Antivirus",
          signatureMatch: "Signatur-Abgleich",
          signatureMatchDesc: "Bekannte Signatur-Suche",
        },
        username: {
          githubProfile: "GitHub-Profil",
          githubProfileDesc: "Profil und Repositories",
          socialMedia: "Soziale Medien",
          socialMediaDesc: "Soziale Netzwerke",
          forums: "Foren",
          forumsDesc: "Foren und Communities",
          dataBreaches: "Datenlecks",
          dataBreachesDesc: "Datenleck-Prüfung",
        },
        card: {
          binLookup: "BIN-Suche",
          binLookupDesc: "BIN-Nummern-Informationen",
          bankInfo: "Bank-Info",
          bankInfoDesc: "Kartenausstellende Bank",
          cardType: "Kartentyp",
          cardTypeDesc: "Debit-/Kreditkarte",
          country: "Land",
          countryDesc: "Ausstellungsland",
        },
        password: {
          entropyCalc: "Entropie",
          entropyCalcDesc: "Berechnung der Bitstärke",
          breachCheck: "Leck-Prüfung",
          breachCheckDesc: "HIBP-Datenbanksuche",
          patternDetect: "Muster",
          patternDetectDesc: "Tastatursequenzen, Wiederholungen",
          crackTime: "Knackzeit",
          crackTimeDesc: "Online/Offline-Schätzung",
        },
        dns: {
          aRecords: "A/AAAA-Einträge",
          aRecordsDesc: "IP-Adressauflösung",
          mxRecords: "MX-Einträge",
          mxRecordsDesc: "Mailserver-Konfiguration",
          spfDmarc: "SPF/DMARC",
          spfDmarcDesc: "E-Mail-Authentifizierung",
          dnssec: "DNSSEC",
          dnssecDesc: "DNS-Sicherheitserweiterungen",
        },
        ssl: {
          certValidity: "Zertifikat",
          certValidityDesc: "Gültigkeitsprüfung",
          issuerCheck: "Aussteller",
          issuerCheckDesc: "Zertifizierungsstelle",
          hstsCheck: "HSTS",
          hstsCheckDesc: "Transportsicherheitsrichtlinie",
          sanAnalysis: "SAN-Domains",
          sanAnalysisDesc: "Alternative Subjektnamen",
        },
        mac: {
          ouiLookup: "OUI-Suche",
          ouiLookupDesc: "Herstellerkennung",
          vendorId: "Hersteller",
          vendorIdDesc: "Gerätehersteller",
          vmDetect: "VM-Erkennung",
          vmDetectDesc: "Virtuelle Maschine-Prüfung",
          typeAnalysis: "Typ",
          typeAnalysisDesc: "Unicast/Multicast-Analyse",
        },
        exif: {
          gpsData: "GPS-Daten",
          gpsDataDesc: "Standortkoordinaten",
          cameraInfo: "Kamera",
          cameraInfoDesc: "Modell und Einstellungen",
          dateTime: "Datum/Zeit",
          dateTimeDesc: "Aufnahmezeit",
          software: "Software",
          softwareDesc: "Bearbeitungssoftware",
        },
        geoint: {
          regionHints: "Regionshinweise",
          regionHintsDesc: "Ortsbestimmung",
          roadSigns: "Verkehrszeichen",
          roadSignsDesc: "Schilderanalyse",
          architecture: "Architektur",
          architectureDesc: "Baustil",
          vegetation: "Vegetation",
          vegetationDesc: "Flora und Landschaft",
        },
      },
      bulkMode: "Massenmodus",
      singleMode: "Einzelmodus",
      bulkPlaceholder: "Werte eingeben (einer pro Zeile, max. 20)",
      bulkMax: "Maximal 20 Werte auf einmal",
      bulkComplete: "Massenprüfung abgeschlossen",
      bulkChecked: "{count} Objekte geprüft",
      limitReachedTitle: "Limit erreicht",
      limitReachedDesc: "Ihre kostenlosen Anfragen sind aufgebraucht. Wählen Sie einen Plan zum Fortfahren.",
      enterValueError: "Geben Sie einen Wert zur Prüfung ein",
      checkError: "Prüfung konnte nicht durchgeführt werden",
      resultCopied: "Kopiert!",
      resultCopiedDesc: "Prüfungsergebnis in die Zwischenablage kopiert",
      copyFailed: "Kopieren fehlgeschlagen",
      requestSent: "Antrag gesendet!",
      requestSentDesc: "Antrag #{id} erstellt. Warten Sie auf die Bestätigung des Administrators.",
      enterTxHash: "TX Hash der Transaktion eingeben",
      paymentAddress: "Zahlungsadresse (TRC20 USDT)",
      txHashLabel: "TX Hash",
      txHashPlaceholder: "TX Hash der Transaktion eingeben...",
      submitRequestBtn: "Antrag einreichen",
      requestWillBeSent: "Der Antrag wird zur Bestätigung an den Administrator in Telegram gesendet",
      keyboardShortcuts: "Tastenkürzel",
      requestsRemaining: "Verbleibende Anfragen",
      statistics: "Statistiken",
      checks: "Prüfungen",
      checksToday: "Heute",
      threats: "Bedrohungen",
      recentChecksLabel: "Letzte Prüfungen",
      systemLoading: "System wird geladen...",
      systemActive: "System aktiv",
      checksRemaining: "Verbleibende Prüfungen",
      whatIsAnalyzed: "Was wird analysiert",
      checkProgress: "Prüfungsfortschritt...",
      scanInProgress: "Scan läuft...",
      bulkScan: "Massen-Scan",
      scan: "Scannen",
      profile: "Profil",
      subscription: "Abonnement",
      quickActions: "Schnellaktionen",
      repeatLastChecks: "Wiederholen Sie die letzten Prüfungen mit einem Klick",
      all: "Alle",
      enabled: "Aktiviert",
      disabled: "Deaktiviert",
      values: "Werte",
      securityScanner: "Security Scanner",
      selectTypeAndEnter: "Wählen Sie den Prüfungstyp und geben Sie Daten zur Analyse ein",
      online: "Online",
      botSyncOk: "Bot sync OK",
      checkPlaceholders: {
        ip: "8.8.8.8",
        wallet: "0x1234...abcd",
        email: "user@example.com",
        phone: "+380501234567",
        domain: "example.com",
        url: "https://example.com/path",
        bot: "123456789:ABC-DEF...",
        cve: "CVE-2024-1234",
        hash: "d41d8cd98f00b204e9800998ecf8427e",
        username: "johndoe",
        card: "411111",
        password: "MyP@ssw0rd!",
        dns: "example.com",
        ssl: "example.com",
        mac: "AA:BB:CC:DD:EE:FF",
        exif: "Upload photo",
        geoint: "Select region",
      },
      checkLabels: {
        ip: "IP/GEO",
        wallet: "Krypto-Wallet",
        email: "E-Mail OSINT",
        phone: "Telefonsuche",
        domain: "Domain-Analyse",
        url: "URL-Scanner",
        bot: "Bot-Token",
        cve: "CVE-Scan",
        hash: "Hash-Prüfung",
        username: "OSINT Benutzername",
        card: "Karten-BIN",
        password: "Passwort",
        dns: "DNS",
        ssl: "SSL/TLS",
        mac: "MAC",
        exif: "EXIF",
        geoint: "GEOINT",
      },
    },
    account: {
      title: "Konto",
      profile: "Profil",
      settings: "Einstellungen",
      telegramId: "Telegram ID",
      username: "Benutzername",
      tier: "Stufe",
      requestsLeft: "Verbleibende Anfragen",
      streak: "Serie",
      streakDays: "Tage in Folge",
      language: "Sprache",
      notifications: "Benachrichtigungen",
      sessions: "Sitzungen",
      security: "Sicherheit",
      syncInfo: "Dieses Profil ist zwischen Bot und Website synchronisiert",
      editProfile: "Profil bearbeiten",
      changePassword: "Passwort ändern",
      totalChecks: "Gesamte Prüfungen",
      activeMonitors: "Aktive Überwachungen",
      achievements: "Erfolge",
      mostUsedTypes: "Häufigste Typen",
      emailNotifications: "E-Mail-Benachrichtigungen",
      emailNotificationsDesc: "Per E-Mail",
      telegramNotifications: "Telegram",
      telegramNotificationsDesc: "Nachrichten",
      threatAlerts: "Bedrohungen",
      threatAlertsDesc: "Sofortige Alarme",
      updateNotifications: "Aktualisierungen",
      updateNotificationsDesc: "Neue Funktionen",
      activeSessions: "Aktive Sitzungen",
      currentSession: "Aktuelle Sitzung",
      lastActive: "Letzter Zugriff",
      riskHunter: "Risk Hunter",
      riskHunterDesc: "10 Prüfungen",
      scamSlayer: "Scam Slayer",
      scamSlayerDesc: "50 Prüfungen",
      streakMaster: "Streak Master",
      streakMasterDesc: "7 Tage in Folge",
      referralKing: "Referral King",
      referralKingDesc: "5 Empfehlungen",
      completed: "Fertig",
      interfaceLanguage: "Sprache der Oberfläche",
      chooseLanguage: "Wählen Sie eine passende Sprache",
      apiKey: "API-Schlüssel",
      forIntegration: "Zur Integration",
      upgradeForApi: "Upgraden für API",
      apiAvailable: "API verfügbar",
      copyKey: "Kopieren",
      keyCopied: "Kopiert!",
      regenerateKey: "Regenerieren",
      apiKeyDesc: "Verwenden Sie diesen Schlüssel für den Zugriff auf die DARKSHARE API",
      subscriptionTitle: "Abonnement",
      currentPlan: "Aktueller Plan",
      basicPlan: "Basisplan",
      professionalPlan: "Professioneller Plan",
      corporatePlan: "Unternehmensplan",
      upgradePlan: "Plan upgraden",
      requests: "Anfragen",
      remaining: "Verbleibend",
      lastLogin: "Letzter Login",
      sessionsManage: "Sitzungen",
      manage: "Verwalten",
      referrals: "Empfehlungen",
      top: "Top",
      ref: "Ref",
      sessionDeleted: "Sitzung beendet",
      sessionDeleteError: "Fehler beim Beenden der Sitzung",
      settingsSaved: "Einstellungen gespeichert",
      settingsSaveError: "Fehler beim Speichern der Einstellungen",
      apiKeyRegenerated: "API-Schlüssel regeneriert",
      apiKeyRegenerateError: "Fehler beim Regenerieren des Schlüssels",
      active: "Aktiv",
      connected: "Verbunden",
      deleteAllSessions: "Alle anderen Sitzungen löschen",
      allSessionsDeleted: "Alle anderen Sitzungen gelöscht",
      allSessionsDeleteError: "Fehler beim Löschen der Sitzungen",
      twoFactorAuth: "Zwei-Faktor-Authentifizierung",
      twoFactorDesc: "Fügen Sie Ihrem Konto zusätzliche Sicherheit mit TOTP hinzu",
      twoFactorEnabled: "2FA aktiviert",
      twoFactorDisabled: "2FA deaktiviert",
      twoFactorSetup: "2FA einrichten",
      twoFactorScanQR: "Scannen Sie den QR-Code mit Ihrer Authenticator-App",
      twoFactorManualKey: "Oder geben Sie diesen Schlüssel manuell ein",
      twoFactorEnterCode: "Bestätigungscode eingeben",
      twoFactorVerify: "Bestätigen und aktivieren",
      twoFactorDisable: "2FA deaktivieren",
      twoFactorEnable: "2FA aktivieren",
      twoFactorSuccess: "Zwei-Faktor-Authentifizierung aktiviert",
      twoFactorDisableSuccess: "Zwei-Faktor-Authentifizierung deaktiviert",
      twoFactorError: "2FA-Einrichtung fehlgeschlagen",
      twoFactorInvalidCode: "Ungültiger Bestätigungscode",
      twoFactorRequired: "Zwei-Faktor-Authentifizierung erforderlich",
      twoFactorLoginDesc: "Geben Sie den Code aus Ihrer Authenticator-App ein",
      activityHeatmap: "Aktivitätskarte",
      activityLast30Days: "Letzte 30 Tage",
      noActivity: "Keine Aktivität",
      scans: "Scans",
      securityLevel: "Sicherheitsstufe",
      levelBeginner: "Anfänger",
      levelAnalyst: "Analyst",
      levelExpert: "Experte",
      levelElite: "Elite",
      pushNotifications: "Push-Benachrichtigungen",
      pushNotificationsDesc: "Browser-Push-Benachrichtigungen für Alarme erhalten",
      pushEnabled: "Push-Benachrichtigungen aktiviert",
      pushDisabled: "Push-Benachrichtigungen deaktiviert",
      pushNotSupported: "Push-Benachrichtigungen werden in diesem Browser nicht unterstützt",
      pushPermissionDenied: "Benachrichtigungsberechtigung verweigert",
      appInfo: "App-Info",
      appVersion: "Version",
      cacheSize: "Cache-Größe",
      lastSync: "Letzte Synchronisierung",
      calculating: "Berechne...",
    },
    landing: {
      hero: {
        badge: "{N}+ Live-OSINT-Quellen · 14 Leak-Datenbanken · ohne Anmeldung",
        title: "Gehackt? Steckt ein Betrüger dahinter?",
        titleHighlight: "Finde es in Sekunden heraus.",
        description: "Gib eine E-Mail, Telefon, Nutzername, Wallet, Domain oder IP ein und erhalte in Sekunden einen Risiko-Score von 0–100 über {N}+ OSINT-Quellen und 14 Leak-Datenbanken. Ohne Konto, ohne Geschwätz — echte Befunde.",
      },
      features: {
        title: "Funktionen",
        protection: "Vollständiger Schutz",
        modules: "10 Module",
        modulesDesc: "IP, Wallet, E-Mail, Telefon, Domain, URL, CVE, Hash, Nutzername, Bot",
        instant: "Sofortige Prüfung",
        realTimeAnalysis: "Echtzeit-Bedrohungsanalyse",
        resultInSeconds: "Ergebnis in Sekunden",
      },
      stats: {
        users: "Benutzer",
        monitors: "Überwachungen",
        threats: "Bedrohungen",
        today: "Heute",
      },
      cta: {
        webDashboard: "Web-Dashboard",
        telegramBot: "Telegram Bot",
        getStarted: "Loslegen",
        freeStart: "Kostenlos starten",
        apiIntegration: "API-Integration",
      },
      activity: "Live-Aktivität",
      topHunters: "Top-Jäger",
      realtime: "Echtzeit",
      trusted: "Vertrauen von Profis",
      todayDetected: {
        title: "Heute erkannt",
        walletsHighRisk: "Wallets mit hohem Risiko",
        domainsComplaints: "Domains mit Beschwerden",
        phonesMatches: "Telefone mit wiederholten Treffern",
        cta: "Vor der Überweisung prüfen",
      },
      whenToUse: {
        badge: "Wann verwenden",
        title: "Prüfen Sie vor dem Handeln",
        subtitle: "Nutzen Sie DARKSHARE in entscheidenden Momenten, um sich vor Betrug und finanziellen Verlusten zu schützen",
        cryptoTitle: "Vor Krypto-Überweisungen",
        cryptoDesc: "Prüfen Sie die Wallet des Empfängers auf Verbindungen zu Mixern, Sanktionslisten und verdächtigen Aktivitäten",
        telegramTitle: "Vor Telegram-Käufen",
        telegramDesc: "Überprüfen Sie das Konto des Verkäufers, Telefon und Domain, bevor Sie für Waren oder Dienstleistungen über Telegram bezahlen",
        investTitle: "Vor Investitionen",
        investDesc: "Analysieren Sie die Domain des Projekts, Team-Wallets und E-Mails, um potenzielle Betrügereien oder Pyramidensysteme zu erkennen",
        partnerTitle: "Vor neuer Partnerschaft",
        partnerDesc: "Führen Sie eine umfassende Prüfung der Domain, E-Mail und des digitalen Fußabdrucks des neuen Partners vor Vertragsabschluss durch",
      },
    },
    monitoring: {
      title: "Überwachung",
      activeMonitors: "Aktive Überwachungen",
      addMonitor: "Monitor hinzufügen",
      noMonitors: "Keine aktiven Überwachungen",
      noMonitorsHint: "Fügen Sie ein Objekt hinzu, um Änderungen zu verfolgen",
      lastCheck: "Letzte Prüfung",
      status: {
        active: "Aktiv",
        paused: "Pausiert",
      },
      alertsThisWeek: "Warnungen diese Woche",
      lastAlert: "Letzte Warnung",
      delete: "Löschen",
      howItWorks: "Wie funktioniert die Überwachung?",
      learnAbout: "Erfahren Sie mehr über die Funktionen",
      riskTrendUp: "Gestiegen",
      riskTrendDown: "Gesunken",
      riskTrendStable: "Stabil",
      totalMonitors: "Aktive Überwachungen",
      alertsTotal: "Warnungen diese Woche",
      lastAlertLabel: "Letzte Warnung",
      addNewMonitor: "Neuen Monitor hinzufügen",
      addObjectPlaceholder: "Wert eingeben...",
      selectType: "Typ auswählen",
      addButton: "Hinzufügen",
      monitorCreated: "Monitor erstellt",
      monitorCreatedDesc: "Objekt zur Überwachung hinzugefügt",
      monitorError: "Fehler",
      monitorErrorDesc: "Monitor konnte nicht erstellt werden",
      deleted: "Gelöscht",
      deletedDesc: "Monitor gelöscht",
      enterValueError: "Geben Sie einen Wert zur Überwachung ein",
      monitoring247: "Automatische Prüfungen",
      monitoring247Desc: "Das System überprüft automatisch hinzugefügte Objekte alle 5 Minuten auf Änderungen des Risikoniveaus.",
      instantAlerts: "Sofortige Benachrichtigungen",
      instantAlertsDesc: "Bei Änderung des Risikoniveaus erhalten Sie eine Benachrichtigung in Telegram und per E-Mail.",
      riskTracking: "Trend-Tracking",
      riskTrackingDesc: "Verfolgen Sie, wie sich das Risikoniveau von Objekten im Laufe der Zeit ändert, um Entscheidungen zu treffen.",
      dataSecurity: "Datensicherheit",
      dataSecurityDesc: "Alle Überwachungsdaten werden verschlüsselt gespeichert und sind für Dritte nicht zugänglich.",
      typeIp: "IP-Adresse",
      typeWallet: "Wallet",
      typeEmail: "E-Mail",
      typePhone: "Telefon",
      typeDomain: "Domain",
      typeUrl: "URL",
      typeBot: "Telegram-Bot",
      typeCve: "CVE",
      typeHash: "Datei-Hash",
      typeUsername: "Benutzername",
      typeCard: "Karten-BIN",
      typePassword: "Passwort",
      typeDns: "DNS-Eintrag",
      typeSsl: "SSL-Zertifikat",
      typeMac: "MAC-Adresse",
    },
    history: {
      title: "Verlauf",
      noHistory: "Noch kein Verlauf",
      filter: "Filter",
      all: "Alle",
      today: "Heute",
      thisWeek: "Diese Woche",
      thisMonth: "Dieser Monat",
      exportCsv: "CSV exportieren",
      exportJson: "JSON exportieren",
      viewReport: "Bericht anzeigen",
      totalChecks: "Gesamte Prüfungen",
      thisWeekChecks: "Diese Woche",
      criticalRisks: "Kritische Risiken",
      pdfDownloaded: "PDF heruntergeladen",
      searchPlaceholder: "Nach Ziel suchen...",
      allTime: "Gesamte Zeit",
      loadingHistory: "Verlauf wird geladen...",
      nothingFound: "Nichts gefunden",
      changeFilters: "Versuchen Sie, Filter oder Suchbegriff zu ändern",
      clearFilters: "Filter löschen",
      emptyHistory: "Verlauf ist leer",
      emptyHistoryHint: "Führen Sie Ihre erste Prüfung durch, um Ergebnisse hier zu sehen",
      startChecking: "Prüfung starten",
      showingResults: "Zeige {filtered} von {total} Einträgen",
      newCheck: "Neue Prüfung",
      copied: "Kopiert",
      copiedDesc: "Ziel in die Zwischenablage kopiert",
      copyError: "Kopieren fehlgeschlagen",
      riskAll: "Alle",
      riskLow: "Niedrig",
      riskMedium: "Mittel",
      riskHigh: "Hoch",
      riskCritical: "Kritisch",
    },
    referral: {
      title: "Empfehlungsprogramm",
      yourCode: "Ihr Code",
      yourLink: "Ihr Link",
      referralsCount: "Empfehlungen",
      earnings: "Verdienst",
      invite: "Laden Sie Freunde ein und verdienen Sie Boni!",
      howItWorks: "So funktioniert es",
      copyLink: "Link kopieren",
      shareWith: "Teilen mit",
      rewards: "Belohnungen",
      pending: "Ausstehend",
      shareMessage: "Tritt DARKSHARE bei - dem besten OSINT-Service! Nutze meinen Code {code} für Boni!",
      codeCopied: "Kopiert!",
      codeCopiedDesc: "Empfehlungscode in die Zwischenablage kopiert",
      linkCopied: "Kopiert!",
      linkCopiedDesc: "Empfehlungslink in die Zwischenablage kopiert",
      copyErrorTitle: "Kopierfehler",
      copyErrorDesc: "Code konnte nicht kopiert werden. Versuchen Sie es erneut.",
      totalReferrals: "Eingeladen",
      totalBonus: "Verdient",
      pendingBonusLabel: "Ausstehend",
      earnedRequests: "Anfragen",
      starterBonus: "+5 Anfragen",
      activeBonus: "+10 Anfragen + 5% Rabatt",
      ambassadorBonus: "+30 Anfragen + 10% Rabatt",
      eliteBonus: "Unbegrenzte Anfragen + 20% Rabatt",
      noReferrals: "Noch keine Empfehlungen",
      inviteFriendsHint: "Teilen Sie Ihren Empfehlungscode mit Freunden und erhalten Sie Boni für jeden eingeladenen Benutzer",
      yourReferrals: "Eingeladene Benutzer",
      joined: "Beigetreten",
      referralLink: "Empfehlungslink",
      referralProgram: "Empfehlungsprogramm",
      inviteFriendsDesc: "Laden Sie Freunde ein und erhalten Sie Boni",
      yourRefCode: "Ihr Empfehlungscode",
      rewardLevels: "Belohnungsstufen",
      current: "Aktuell",
      bonus: "Bonus",
      waiting: "Wartend",
      referralsLabel: "Empfehlungen",
      howItWorksTitle: "Wie funktioniert es?",
      step1: "Teilen Sie Ihren Empfehlungscode oder Link mit Freunden",
      step2: "Wenn sich ein Freund mit Ihrem Code registriert, erhält er +5 kostenlose Anfragen",
      step3: "Sie erhalten +3 Anfragen für jeden eingeladenen Benutzer",
      step4: "Erreichen Sie neue Stufen für größere Boni und Rabatte",
      invitedUsers: "Eingeladene Benutzer",
      copied: "Kopiert",
      copyBtn: "Kopieren",
      reversh: {
        title: "Reversh Partnerprogramm",
        description: "Verdienen Sie bis zu 70% von geworbenen Kunden",
        name: "Ihr Name",
        phone: "Telefonnummer",
        email: "Email",
        method: "Wie planen Sie Kunden zu gewinnen?",
        volume: "Erwartetes monatliches Volumen",
        submit: "Bewerbung einreichen",
        success: "Bewerbung eingereicht!",
        successDesc: "Unser Team wird sich bald bei Ihnen melden",
      },
    },
    time: {
      justNow: "gerade eben",
      minutesAgo: "Min. her",
      hoursAgo: "Std. her",
      daysAgo: "T. her",
      waiting: "Wartend",
    },
    errors: {
      networkError: "Netzwerkfehler. Bitte versuchen Sie es erneut.",
      unauthorized: "Bitte melden Sie sich an, um fortzufahren.",
      notFound: "Nicht gefunden",
      serverError: "Dienst vorübergehend nicht verfügbar. Bitte in einer Minute erneut versuchen.",
      invalidInput: "Ungültige Eingabe",
      limitReached: "Tägliches Limit für kostenlose Scans erreicht. Bitte anmelden für mehr.",
      detectFormat: "Format konnte nicht erkannt werden. Geben Sie eine E-Mail, Telefonnummer, Benutzername, Domain, IP oder Wallet ein.",
      parseResponse: "Serverantwort konnte nicht verarbeitet werden.",
      quickCheckFailed: "Scan fehlgeschlagen. Bitte erneut versuchen.",
    },
    footer: {
      description: "Professionelle Plattform für OSINT-Aufklärung und Cyber-Bedrohungsanalyse. Sichere und ethische Erfassung öffentlicher Daten.",
      legal: "Rechtliches",
      termsOfService: "Nutzungsbedingungen",
      privacyPolicy: "Datenschutzrichtlinie",
      contact: "Kontakt",
      disclaimer: "Haftungsausschluss",
      disclaimerText: "DARKSHARE stellt OSINT-Tools ausschließlich für legitime Cybersicherheitszwecke bereit. Benutzer sind für die Einhaltung lokaler Gesetze verantwortlich. Wir sammeln nur öffentlich verfügbare Informationen.",
      allRightsReserved: "Alle Rechte vorbehalten.",
      terms: "Bedingungen",
      privacy: "Datenschutz",
      systemsOnline: "Systeme online",
    },
    mobile: {
      home: "Startseite",
      checks: "Prüfungen",
      checksToday: "Heute",
      history: "Verlauf",
      monitoring: "Überwachung",
      referrals: "Empfehlungen",
      profile: "Profil",
      pricing: "Preise",
      signInTelegram: "Mit Telegram anmelden",
      telegramBot: "Telegram Bot",
      logout: "Abmelden",
    },
    threatFeed: {
      title: "Bedrohungs-Feed",
      subtitle: "Echtzeit-CVEs und Cyber-Bedrohungen",
      autoRefresh: "Auto-Aktualisierung alle 5 Min.",
      threatsCount: "Bedrohungen",
      typeCve: "CVE",
      typeMalware: "Malware",
      typePhishing: "Phishing",
      typeBotnet: "Botnet",
      typeRansomware: "Ransomware",
      typeApt: "APT",
    },
    support: {
      title: "Support kontaktieren",
      subtitle: "Haben Sie eine Frage oder brauchen Hilfe? Senden Sie uns eine Nachricht.",
      contactInfo: "Kontaktinformationen",
      email: "Support-E-Mail",
      formTitle: "Anfrage senden",
      nameLabel: "Ihr Name",
      namePlaceholder: "Geben Sie Ihren Namen ein",
      contactLabel: "Telefon / Telegram / E-Mail",
      contactPlaceholder: "Wie konnen wir Sie erreichen?",
      messageLabel: "Nachricht",
      messagePlaceholder: "Beschreiben Sie Ihr Problem oder Ihre Frage...",
      sent: "Anfrage gesendet",
      sentDesc: "Unser Team wird Ihre Anfrage prufen und sich bei Ihnen melden.",
    },
    chat: {
      title: "Community-Chat",
      subtitle: "Diskutieren Sie Sicherheitsrisiken mit anderen Benutzern",
      empty: "Noch keine Nachrichten. Starten Sie das Gesprach!",
      placeholder: "Nachricht eingeben...",
    },
  },
};

export const languageNames: Record<Language, string> = {
  en: "English",
  uk: "Українська",
  ru: "Русский",
  es: "Español",
  de: "Deutsch",
};

export const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  uk: "🇺🇦",
  ru: "🇷🇺",
  es: "🇪🇸",
  de: "🇩🇪",
};
