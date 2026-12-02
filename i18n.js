const CinemaLanguage = (() => {
  const messages = {
    title: ['映前 · 影院选座', 'Before the Film · Cinema Seat Finder'],
    description: ['影院选座与三维座位视角的交互原型。', 'Choose a cinema seat and preview its view in 3D.'],
    brand: ['映前', 'Before the Film'],
    prototype: ['CDT501 · 交互原型', 'CDT501 · Interactive demo'],
    publicPrototype: ['独立课程演示', 'Independent course demo'],
    heading: ['影院选座', 'Cinema seat finder'],
    directory: ['影院目录', 'Cinema directory'],
    changeCinema: ['切换影院', 'Change cinema'],
    chooseCinema: ['选择影厅', 'Choose an auditorium'],
    analysisSelectHint: ['单击查看分析，双击选座或取消；也可使用座位按钮。', 'Click to analyze. Double-click to select or deselect, or use the seat button.'],
    analysisSelected: ['已选择 {0}', '{0} selected'],
    analysisRow: ['排号', 'Row'],
    analysisSeatNumber: ['座号', 'Seat'],
    fullSeatMap: ['查看全厅座位图', 'Open full seat map'],
    analysisDeselected: ['已取消 {0}', '{0} deselected'],
    cancelSeat: ['取消 {0}', 'Deselect {0}'],
    selectedCancel: ['已选 · 取消', 'Selected · Remove'],
    analysisSelectionFull: ['最多可选 4 座，请先取消一个已选座位。', 'Select up to 4 seats. Remove a selected seat first.'],
    currentCinema: ['当前影院：{0}', 'Current cinema: {0}'],
    cinemaFormat: ['放映制式', 'Format'],
    screenSize: ['银幕尺寸', 'Screen dimensions'],
    cancelCinema: ['取消', 'Cancel'],
    enterCinema: ['进入影厅', 'Enter auditorium'],
    exploreAnalysis: ['向下探索 · 俯视与视线分析', 'Explore below · Views and sightlines'],
    analysisParameters: ['视角数据与模型参数', 'View data and model parameters'],
    region: ['地区', 'Region'],
    city: ['城市', 'City'],
    cinema: ['影院', 'Cinema'],
    cinemaViews: ['影院页面', 'Cinema views'],
    viewControls: ['视角控制', 'View controls'],
    replayRoute: ['重播路线', 'Replay route'],
    noExitRoute: ['当前起点没有可达出口，请更换起点或查看现场指引。', 'No reachable exit from this seat. Choose another start or follow on-site signs.'],
    alreadySelected: ['已选', 'Selected'],
    enlargeMap: ['放大选座', 'Enlarge seats'],
    fitMap: ['适应全图', 'Fit all seats'],
    compareSeat: ['切换比较座位', 'Compare selected seats'],
    currentPreview: ['正在预览 · {0}', 'Viewing · {0}'],
    screenBounce: ['幕面映光', 'Screen light spill'],
    lensOptions: ['镜头取景', 'Lens framing'],
    changeFilm: ['更换幕面图片', 'Change screen image'],
    resetFilm: ['恢复默认', 'Restore default'],
    filmImageHint: ['图片仅用于本次预览', 'Your image is used only for this preview'],
    filmImageLoaded: ['幕面图片已更换', 'Screen image updated'],
    filmImageError: ['图片读取失败，请选择 JPG、PNG 或 WebP（20 MB 以内）。', 'Could not load the image. Choose JPG, PNG or WebP under 20 MB.'],
    naturalView: ['自然视角', 'Natural view'],
    wideView: ['广角视角', 'Wide view'],
    lensHint: ['自然视角减少边缘拉伸。近排或巨幕可能超出画面，可拖动环视。', 'Natural view reduces edge stretching. A large screen or front-row view may extend beyond the frame. Drag to look around.'],
    dockMore: ['更多', 'More'],
    dockLess: ['收起', 'Less'],
    navSeatMap: ['选座', 'Seat map'],
    navPreview: ['入座体验', 'Take a seat'],
    navAnalysis: ['视角分析', 'Sightlines'],
    changeAnalysisSeat: ['换座', 'Change seat'],
    recentExit: ['查看疏散路线', 'View exit route'],
    cancelSelection: ['取消', 'Remove'],
    cancelCurrentSeat: ['取消座位', 'Deselect'],
    previewChipCancel: ['预览 {0}，双击取消选择', 'Preview {0}; double-click to deselect'],
    regionOption: ['{0} · {1} 家', '{0} · {1}'],
    analysisTitle: ['俯视与视线分析', 'Sightline analysis'],
    sources: ['资料来源与估算 ', 'Sources and estimates '],
    seatLayout: ['座位布局', 'Seat layout'],
    workbook: ['工作簿重建', 'Workbook model'],
    ticket: ['票务存档', 'Ticketing archive'],
    screen: ['银幕', 'Screen'],
    seatMap: ['座位图', 'Seat map'],
    sourceLink: ['查看出处', 'View source'],
    parameters: ['模型参数', 'Model parameters'],
    archiveEstimate: ['票务座位图 · 几何估算', 'Ticketing layout · estimated geometry'],
    publicEstimate: ['公开规格 · 简化模型', 'Public specs · simplified model'],
    workbookEstimate: ['工作簿重建 · 几何估算', 'Workbook layout · estimated geometry'],
    modelGeneric: ['依据登记容量和银幕尺寸建立简化模型。', 'Simplified model based on listed capacity and screen dimensions.'],
    modelWorkbook: ['按《影厅几何数据》估算。', 'Estimated from the auditorium geometry workbook.'],
    modelValues: [
      '首排距幕 {0} m，幕下沿 {1} m，排距 {2} m，座距 {3} m，眼高 {4} m。逐排标高按基础视线超高 {5} m 加高靠背椅余量 {6} m 递推。弧深 {7} m 与字幕基线（画面下方 5%）为示意。',
      'Front row distance {0} m. Screen bottom {1} m above floor. Row spacing {2} m, seat pitch {3} m, seated eye height {4} m. Row elevations use {5} m of sightline clearance plus {6} m for high seat backs. Screen curvature depth ({7} m) and subtitle position (5% above the image bottom) are illustrative.'
    ],
    analysisHint: [
      '点任意座位查看分析。需要选座时，返回座位图。',
      'Tap a seat to inspect its sightlines. Use Seat map to change your selection.'
    ],
    seatLegend: ['座位图例', 'Seat map legend'],
    available: ['可预览', 'Available to preview'],
    selected: ['已选', 'Selected'],
    viewing: ['正在预览', 'Viewing'],
    scrollBoth: ['滑动查看全部排号和座位', 'Scroll to see all rows and seats'],
    scrollSides: ['横滑查看两侧座位', 'Scroll sideways to see more seats'],
    scrollRows: ['上下滑动查看其他排', 'Scroll to see more rows'],
    previewTitle: ['座位视角预览', 'View from the seat'],
    analyzeSeat: ['分析此座', 'Analyze this seat'],
    previewSeat: ['预览此座', 'Preview this seat'],
    auditoriumLabel: [
      '三维观影视角。上下方向键前后换排，左右方向键转头。总览时滚轮缩放。',
      '3D seat view. Use Up and Down to change rows, and Left and Right to look around. Scroll to zoom in the overview.'
    ],
    emptyView: ['选一个座位，即可预览视角', 'Choose a seat to preview its view'],
    viewError: ['当前浏览器无法渲染三维影厅。仍可使用俯视分析。', '3D is unavailable in this browser. You can still use Sightline analysis.'],
    overviewTip: ['单击选座 · 双击入座 · 滚轮缩放', 'Click to select · Double-click to enter · Scroll to zoom'],
    seatTip: ['单击选座 · 双击换位 · 拖动环视', 'Click to select · Double-click to move · Drag to look around'],
    overview: ['影厅总览', 'Auditorium overview'],
    sideView: ['斜侧 · 台阶', 'Side view · Row elevations'],
    showSideView: ['斜侧看台阶', 'Show row elevations'],
    backToOverview: ['返回总览', 'Back to overview'],
    enterSeat: ['进入 {0} 视角', 'Enter seat {0}'],
    enterAfterSelection: ['选座后进入视角', 'Choose a seat to enter'],
    rowNavigation: ['切换观看座位', 'Change viewing seat'],
    seatLeft: [' 左邻座', ' Seat left'],
    seatRight: [' 右邻座', ' Seat right'],
    rowForward: [' 前一排', ' Row ahead'],
    rowBack: [' 后一排', ' Row behind'],
    screeningMode: ['放映灯光', 'Screening lights'],
    hallLights: ['影厅灯光', 'Auditorium lights'],
    lightsOn: ['灯光 · 亮', 'Lights · On'],
    lightsOff: ['灯光 · 暗', 'Lights · Off'],
    turnLightsOn: ['打开影厅灯光', 'Turn on auditorium lights'],
    turnLightsOff: ['关闭影厅灯光', 'Turn off auditorium lights'],
    fullscreen: ['全屏', 'Fullscreen'],
    exitFullscreen: ['退出全屏', 'Exit fullscreen'],
    levelView: ['平视', 'Look level'],
    resetView: ['回正视角', 'Recenter'],
    selectSeat: ['选此座', 'Select seat'],
    deselectSeat: ['取消此座', 'Deselect seat'],
    planHeading: ['水平视线', 'Horizontal sightlines'],
    planLabel: [
      '影厅俯视图，显示座位朝向、银幕两端和银幕中心的视线',
      'Top-down auditorium view showing the seat direction and sightlines to the screen edges and center'
    ],
    speakers: ['假设扬声器', 'Modeled speakers'],
    soundLevel: ['相对声强', 'Relative sound level'],
    screenCenter: ['银幕中心', 'Screen center'],
    seatDirection: ['座位朝向', 'Seat direction'],
    showAcoustics: [' 显示假设声场', ' Show modeled sound field'],
    profileHeading: ['台阶与视线侧剖', 'Row elevations and sightlines'],
    profileLabel: [
      '等比例侧剖图，显示逐排台阶、座位眼高水平线、字幕视线和银幕中心视线',
      'Scale side view showing row elevations, eye level, and sightlines to subtitles and the screen center'
    ],
    rowSteps: ['逐排台阶', 'Row steps'],
    eyeLine: ['眼高水平线', 'Eye level'],
    subtitle: ['字幕', 'Subtitles'],
    chartCenter: ['中心', 'Center'],
    frontRow: ['首排', 'Front row'],
    backRow: ['末排', 'Back row'],
    riseMargin: ['起坡余量 C′', 'Extra sightline clearance C′'],
    defaultMargin: ['6 cm（工作簿默认）', '6 cm (workbook default)'],
    mapElevation: ['座位图地面标高', 'Seat map floor elevations'],
    frontElevation: ['首排 0 m', 'Front row 0 m'],
    lastElevation: ['末排 +{0} m', 'Back row +{0} m'],
    rowElevation: ['{0} 排地面 +{1} m', 'Row {0} floor +{1} m'],
    elevationReference: ['标高相对首排', 'Relative to the front row'],
    riseRange: ['末排高 +{0} m · 最大排间高差 {1} m（估算）', 'Back row +{0} m · Max. step {1} m (estimated)'],
    chartNote: [
      '角度按重建几何估算。仰角为负值时，目标低于座位眼高。',
      'Angles are model estimates. A negative elevation angle means the target is below eye level.'
    ],
    acousticsNote: [
      '声场使用假设的扬声器位置。角度按重建几何估算，负仰角表示目标低于座位眼高。',
      'The sound field uses assumed speaker locations. Angles are model estimates. Negative elevation angles are below eye level.'
    ],
    rowSeat: ['{0} 排 {1} 座', 'Row {0}, seat {1}'],
    viewBadge: ['{0} 排 · {1} 座', 'Row {0} · Seat {1}'],
    seatDetails: [
      '{0} · 地面 +{1} m · 眼高 +{2} m（相对首排地面）',
      '{0} · Floor +{1} m · Eye level +{2} m (above front-row floor)'
    ],
    seatMapLabel: ['{0}座位图', 'Seat map for {0}'],
    mapModelCount: ['{0} 排 · {1} 个模型座位', '{0} rows · {1} modeled seats'],
    mapSeatCount: ['{0} 排 · {1} 座', '{0} rows · {1} seats'],
    screenWidth: ['银幕 · {0} m', 'Screen · {0} m'],
    distance: ['距银幕中心（水平）', 'Horizontal distance to screen center'],
    offset: ['水平偏角', 'Horizontal offset'],
    screenSpan: ['银幕水平张角', 'Screen angular width'],
    centerAngle: ['银幕中心仰角', 'Screen center elevation angle'],
    subtitleAngle: ['字幕仰角', 'Subtitle elevation angle'],
    floorElevation: ['地面标高', 'Floor elevation'],
    eyeHeight: ['眼高（相对首排地面）', 'Eye level (above front-row floor)'],
    seatedEyeHeight: ['坐姿眼高（相对首排）', 'Seated eye level (above front-row floor)'],
    leftward: ['向左', 'left'],
    rightward: ['向右', 'right'],
    selectedSeats: ['已选座位 ', 'Selected seats '],
    noSeat: ['尚未选座', 'No seat selected'],
    seatLimit: ['最多可选 {0} 座', 'Choose up to {0} seats'],
    seatLimitReached: ['已选满 {0} 座，请先取消一个座位', 'You have selected {0} seats. Deselect one to choose another.'],
    previewChip: ['预览座位 {0}', 'Preview seat {0}'],
    clearSeats: ['清空', 'Clear'],
    preview: ['预览视角', 'Preview seat view'],
    backToMap: ['返回座位图', 'Back to seat map'],
    confirmSeats: ['确认座位', 'Confirm seats'],
    bookingTitle: ['确认所选座位', 'Confirm your seats'],
    bookingNote: ['课程原型，仅模拟确认。', 'Course demo. This confirmation is simulated.'],
    back: ['返回', 'Back'],
    confirmDemo: ['确认模拟选座', 'Confirm demo selection'],
    bookingComplete: ['已完成模拟选座确认', 'Demo selection confirmed'],
    exitTitle: ['疏散路线示意', 'Simulated evacuation route'],
    exitNotice: [
      '课程模拟。图中通道和出口为假设。实际疏散请遵循现场安全出口标识和工作人员指引。',
      'Course simulation. Aisles and exits are assumed. In an emergency, follow the venue’s exit signs and staff instructions.'
    ],
    exitMapLabel: ['模拟影厅疏散路线图', 'Simulated auditorium evacuation map'],
    exitRoute: ['示意路线', 'Simulated route'],
    exitMarker: ['示意出口编号', 'Simulated exit marker'],
    startingSeat: ['起点座位', 'Starting seat'],
    exitA: ['左前出口', 'Front left exit'],
    exitB: ['右前出口', 'Front right exit'],
    exitC: ['左后出口', 'Rear left exit'],
    exitD: ['右后出口', 'Rear right exit'],
    exitSummary: ['示意出口 {0} · {1}。模型平面距离 {2} m。', 'Simulated exit {0} · {1}. Modeled distance {2} m.'],
    exitFirst: ['从 {0} 进入本排通道。', 'Step into the row aisle from {0}.'],
    exitLeft: ['面向银幕，沿本排往左侧通道。', 'Facing the screen, go left along the row to the side aisle.'],
    exitRight: ['面向银幕，沿本排往右侧通道。', 'Facing the screen, go right along the row to the side aisle.'],
    exitFront: ['沿侧通道往银幕方向，到达示意出口 {0}。', 'Follow the side aisle toward the screen to simulated exit {0}.'],
    exitRear: ['沿侧通道往后排方向，到达示意出口 {0}。', 'Follow the side aisle toward the back row to simulated exit {0}.'],
    filmName: ['星际回声', 'Echoes of Orbit'],
    filmCue: ['暮色之中，旅程才刚刚开始。', 'As dusk falls, the journey is only beginning.']
  };

  const places = {
    中国大陆: 'Mainland China', 中国香港: 'Hong Kong', 中国澳门: 'Macao',
    香港: 'Hong Kong', 澳门: 'Macao', 哈尔滨: 'Harbin', 东莞: 'Dongguan', 沈阳: 'Shenyang',
    太原: 'Taiyuan', 上海: 'Shanghai', 北京: 'Beijing', 长沙: 'Changsha', 济南: 'Jinan',
    郑州: 'Zhengzhou', 南宁: 'Nanning', 昆明: 'Kunming', 柳州: 'Liuzhou', 大连: 'Dalian',
    兰州: 'Lanzhou', 呼和浩特: 'Hohhot', 厦门: 'Xiamen', 贵阳: 'Guiyang', 深圳: 'Shenzhen'
  };

  const formats = {
    'IMAX GT 激光厅': 'IMAX GT Laser',
    'IMAX 激光厅': 'IMAX Laser',
    '五院 · IMAX 激光厅': 'Auditorium 5 · IMAX Laser',
    'IMAX 激光': 'IMAX Laser',
    'IMAX 激光 XT': 'IMAX Laser XT',
    'IMAX 数字': 'Digital IMAX'
  };

  const venues = {
    'cinema-1': 'Wanda Cinema · Harbin Hadong',
    'dg-gt': 'Wanda Cinema · Dongguan South China Mall',
    'sy-gt': 'Wanda Cinema · Liaoning Science and Technology Museum',
    'cinema-4': 'Wanda Cinema · Taiyuan Longhu',
    'cinema-5': 'Wanda Cinema · Shanghai Qingpu',
    'bj-sjs': 'Wanda Cinema · Beijing Shijingshan',
    'mo-lisboeta': 'Emperor Cinemas · Lisboeta Macau',
    'cinema-8': 'Wanda Cinema · Changsha Jiefang Road',
    'cinema-9': 'Wanda Cinema · Shanghai Jiangqiao',
    'cinema-10': 'Wanda Cinema · Shanghai Wujiaochang',
    'cinema-11': 'Wanda Cinema · Jinan Gaoxin',
    'cinema-12': 'Wanda Cinema · Zhengzhou Erqi',
    'cinema-13': 'Wanda Cinema · Beijing Fangshan Capital Outlets',
    'cinema-14': 'Wanda Cinema · Shanghai Songjiang',
    'cinema-15': 'Wanda Cinema · Nanning Qingxiu',
    'cinema-16': 'Wanda Cinema · Kunming Xishan',
    'sy-athletics': 'Wanda Cinema · Shenyang Olympic Sports Center',
    'cinema-18': 'Wanda Cinema · Liuzhou Chengzhong',
    'cinema-19': 'Wanda Cinema · Dalian Development Zone',
    'hk-isq': 'Emperor Cinemas · Tsim Sha Tsui iSQUARE',
    'cinema-21': 'Wanda Cinema · Lanzhou Chengguan',
    'hk-k11': 'MCL K11 Art House',
    'cinema-23': 'Wanda Cinema · Harbin Haxi',
    'cinema-24': 'Wanda Cinema · Hohhot Wanda Plaza',
    'cinema-25': 'Wanda Cinema · Shanghai Zhoupu',
    'cinema-26': 'Wanda Cinema · Shanghai Pujiang',
    'cinema-27': 'Broadway Circuit · MY CINEMA YOHO MALL',
    'cinema-28': 'Wanda Cinema · Shanghai Zhuanqiao Longsheng Plaza',
    'cinema-29': 'Wanda Cinema · Shanghai Baoshan',
    'cinema-30': 'Wanda Cinema · Xiamen Huli',
    'cinema-31': 'CineArt · MegaBox',
    'cinema-32': 'Wanda Cinema · Guiyang Zhongda Plaza',
    'cinema-33': 'Broadway Circuit · B+ Cinema MOKO',
    'bj-cbd': 'Wanda Cinema · Beijing CBD',
    'sz-longgang': 'Wanda Cinema · Shenzhen Longgang'
  };

  const screenNotes = {
    'cinema-1': 'Uses the advertised dimensions from the data workbook. A separate measurement gives 27.975 × 21.030 m.',
    'dg-gt': 'Uses the November 2025 screen replacement report (28.60 × 20.73 m). A separate measurement differs.',
    'sy-gt': 'Uses the measured dimensions listed in the data workbook (28.261 × 20.792 m). Opening publicity cited 29 × 22 m.',
    'cinema-4': 'Uses newer directory figures of 26.51 × 14.06 m and 384 seats. The older list contains two sets of figures.',
    'bj-sjs': 'Screen dimensions agree with the comparison directory. Capacity uses the post-renovation ticketing record of 394 seats. The older list shows 433.',
    'cinema-8': 'Uses the dimensions and capacity in a recent public listing: 22.42 × 11.51 m and 382 seats.',
    'cinema-9': 'The ticketing page lists a laser auditorium. The auditorium directory specifies IMAX XT.',
    'hk-isq': 'Uses the 20.94 × 11.80 m dimensions reported at opening. Other measurements differ.',
    'cinema-24': 'Uses the cinema chain’s capacity of 398. A recent directory lists 383. The scope of the counts needs verification.',
    'cinema-25': 'The newer auditorium directory lists IMAX Laser XT.',
    'cinema-31': 'Uses the laser auditorium record after the 2025 reopening. The Hong Kong Theatres Association lists 271 seats.',
    'sz-longgang': 'Screen dimensions from a public auditorium directory. Listed capacity: 276 seats.'
  };

  const storageKey = 'cinema-preview-language';
  const requested = new URLSearchParams(location.search).get('lang');
  let saved;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    // An explicit URL still works when browser storage is unavailable.
  }
  const languages = ['zh', 'zh-Hant', 'en'];
  let language = languages.includes(requested) ? requested : languages.includes(saved) ? saved : 'zh';
  const toTraditional = OpenCC.Converter({ from: 'cn', to: 'tw' });
  const localize = value => language === 'zh-Hant' ? toTraditional(String(value)) : value;
  const isEnglish = () => language === 'en';

  function t(key, ...values) {
    return localize(messages[key][Number(isEnglish())].replace(/\{(\d+)\}/g, (_, index) => values[index]));
  }

  function select(value) {
    if (!languages.includes(value)) return;
    language = value;
    const url = new URL(location.href);
    url.searchParams.set('lang', value);
    history.replaceState(history.state, '', url);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The URL preserves the language when storage is unavailable.
    }
  }

  function apply() {
    document.documentElement.lang = isEnglish() ? 'en' : language === 'zh-Hant' ? 'zh-Hant' : 'zh-CN';
    document.title = t('title');
    for (const element of document.querySelectorAll('[data-i18n]')) {
      const source = Array.from(element.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.data.trim());
      if (source) source.data = t(element.dataset.i18n);
    }
    for (const [attribute, dataset, target] of [
      ['data-i18n-label', 'i18nLabel', 'aria-label'],
      ['data-i18n-content', 'i18nContent', 'content']
    ]) {
      for (const element of document.querySelectorAll('[' + attribute + ']')) {
        element.setAttribute(target, t(element.dataset[dataset]));
      }
    }
    const button = document.getElementById('language-switch');
    button.value = language;
    button.setAttribute('aria-label', isEnglish() ? 'Language' : localize('语言'));
  }

  function screenNote(hall) {
    if (!isEnglish()) return hall.screenNote;
    if (hall.basis === 'ticket' && hall.caseId === 'bj-sjs') {
      return 'Uses the workbook dimensions of 23.22 × 12.68 m.';
    }
    if (screenNotes[hall.caseId]) return screenNotes[hall.caseId];
    const comparison = hall.screenNote.match(/列为 ([\d.]+ × [\d.]+ m)、(\d+) 座/);
    if (comparison) {
      return 'Uses the workbook values. The comparison directory lists ' + comparison[1] + ' and ' + comparison[2] + ' seats.';
    }
    if (hall.screenNote === '银幕宽高和容量与对照目录一致。') {
      return 'Screen dimensions and capacity match the comparison directory.';
    }
    return 'See the source for the screen specifications.';
  }

  function seatNote(hall) {
    if (!isEnglish()) return hall.seatNote;
    if (hall.basis === 'ticket') {
      return 'Uses the archived ticketing layout, including its seat numbering and gaps.';
    }
    const reference = hall.seatNote.match(/参考容量为 (\d+) 座/);
    const intro = hall.genericModel ? 'Estimated from listed capacity' : 'Reconstructed from the data workbook';
    const layout = intro + ': ' + hall.rows.length + ' rows of ' + hall.workbookGrid.perRow + ' seats.';
    return layout + (reference ? ' Listed capacity: ' + reference[1] + '.' : '') + ' Seat numbers are model IDs.';
  }

  return {
    t, select, apply, isEnglish, localize,
    screenNote: hall => localize(screenNote(hall)), seatNote: hall => localize(seatNote(hall)),
    place: name => localize(isEnglish() ? places[name] ?? name : name),
    venue: hall => localize(isEnglish() ? venues[hall.caseId] ?? hall.name : hall.name),
    format: name => localize(isEnglish() ? formats[name] ?? name : name)
  };
})();
