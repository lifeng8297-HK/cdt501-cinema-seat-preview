const CinemaLayouts = [
  {
    "id": "cinema-1-workbook",
    "region": "中国大陆",
    "city": "哈尔滨",
    "name": "哈尔滨万达影城（哈东万达 IMAX GT双激光店）",
    "label": "哈尔滨万达影城（哈东万达 IMAX GT双激光店）",
    "format": "IMAX GT",
    "screen": {
      "width": 28.65,
      "height": 21.3,
      "bottom": 1,
      "curve": 0.5
    },
    "aspect": 1.43,
    "firstRow": 9,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 34.25,
    "ceiling": 24.55,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "采用资料包的宣传尺寸，另有测距记录 27.975 × 21.030 m。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%93%88%E5%B0%94%E6%BB%A8%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%93%88%E4%B8%9C%E4%B8%87%E8%BE%BEIMAX%20GT%E5%8F%8C%E6%BF%80%E5%85%89%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-1",
    "basis": "workbook",
    "demo": [
      "11-13",
      "11-14"
    ],
    "columns": 30,
    "capacity": 546,
    "workbookGrid": {
      "perRow": 26,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 21 排、每排 26 座，参考容量为 539 座。网格座号为模型编号。",
    "seats": Array.from({ length: 21 }, () => [[26,19,1],[18,10,11],[9,1,22]])
  },
  {
    "id": "dg-gt-workbook",
    "region": "中国大陆",
    "city": "东莞",
    "name": "东莞万达影城 · 华南 MALL",
    "label": "东莞华南 MALL",
    "format": "IMAX GT 激光厅",
    "screen": {
      "width": 28.6,
      "height": 20.73,
      "bottom": 1,
      "curve": 0.5
    },
    "aspect": 1.43,
    "firstRow": 9,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 34.2,
    "ceiling": 25.25,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "columns": 28,
    "capacity": 504,
    "demo": [
      "11-12",
      "11-13"
    ],
    "screenNote": "采用 2025 年 11 月换幕报道尺寸 28.60 × 20.73 m，另有不同的测距记录。",
    "seatNote": "资料包按 21 排、每排 24 座，参考容量为 503 座。网格座号为模型编号。",
    "screenSource": "https://static.nfnews.com/content/202511/20/c11927749.html",
    "genericModel": false,
    "caseId": "dg-gt",
    "basis": "workbook",
    "workbookGrid": {
      "perRow": 24,
      "aisleWidth": 0.9
    },
    "seats": Array.from({ length: 21 }, () => [[24,17,1],[16,9,11],[8,1,21]])
  },
  {
    "id": "sy-gt-workbook",
    "region": "中国大陆",
    "city": "沈阳",
    "name": "沈阳万达影城（辽宁省科技馆 IMAX GT双激光）",
    "label": "沈阳万达影城（辽宁省科技馆 IMAX GT双激光）",
    "format": "IMAX GT",
    "screen": {
      "width": 28.261,
      "height": 20.792,
      "bottom": 1,
      "curve": 0.5
    },
    "aspect": 1.43,
    "firstRow": 9,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 33.861,
    "ceiling": 22.347,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "采用资料包所列测距 28.261 × 20.792 m。开业宣传口径为 29 × 22 m。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%B2%88%E9%98%B3%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E8%BE%BD%E5%AE%81%E7%9C%81%E7%A7%91%E6%8A%80%E9%A6%86%E2%80%94%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8EIMAX%20GT%E5%8F%8C%E6%BF%80%E5%85%89%EF%BC%89_IMAX",
    "genericModel": false,
    "caseId": "sy-gt",
    "basis": "workbook",
    "demo": [
      "12-13",
      "12-14"
    ],
    "columns": 30,
    "capacity": 598,
    "workbookGrid": {
      "perRow": 26,
      "aisleWidth": 0.9
    },
    "seatNote": "资料包按 23 排、每排 26 座，参考容量为 596 座。网格座号为模型编号。",
    "seats": Array.from({ length: 23 }, () => [[26,19,1],[18,10,11],[9,1,22]])
  },
  {
    "id": "cinema-4-workbook",
    "region": "中国大陆",
    "city": "太原",
    "name": "太原万达影城（龙湖万达广场店）",
    "label": "太原万达影城（龙湖万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 26.51,
      "height": 14.06,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 14.58,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 32.11,
    "ceiling": 17.61,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "采用较新的影厅目录 26.51 × 14.06 m、384 座。旧表含两组参数。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%A4%AA%E5%8E%9F%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%BE%99%E6%B9%96%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-4",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 26,
    "capacity": 396,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 22 座，参考容量为 384 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-5-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（青浦万达茂店）",
    "label": "上海万达影城（青浦万达茂店）",
    "format": "IMAX 数字",
    "screen": {
      "width": 25.76,
      "height": 13.68,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 14.17,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 31.36,
    "ceiling": 17.23,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 23.633 × 12.605 m、333 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%9D%92%E6%B5%A6%E4%B8%87%E8%BE%BE%E8%8C%82%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-5",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 24,
    "capacity": 340,
    "workbookGrid": {
      "perRow": 20,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 20 座，参考容量为 333 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[20,15,1],[14,8,9],[7,1,18]])
  },
  {
    "id": "bj-sjs-workbook",
    "region": "中国大陆",
    "city": "北京",
    "name": "北京万达影城 · 石景山万达广场",
    "label": "北京石景山",
    "format": "IMAX 激光厅",
    "screen": {
      "width": 23.22,
      "height": 12.68,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.77,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.82,
    "ceiling": 16.2,
    "wood": [
      0.16,
      0.19,
      0.25
    ],
    "fabric": [
      0.18,
      0.235,
      0.31
    ],
    "columns": 26,
    "capacity": 440,
    "demo": [
      "10-11",
      "10-12"
    ],
    "screenNote": "银幕尺寸与对照目录一致。容量采用改造后的票务记录 394 座，旧表为 433 座。",
    "seatNote": "资料包按 20 排、每排 22 座，参考容量为 394 座。网格座号为模型编号。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%8C%97%E4%BA%AC%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E7%9F%B3%E6%99%AF%E5%B1%B1%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": false,
    "caseId": "bj-sjs",
    "basis": "workbook",
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seats": Array.from({ length: 20 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "mo-lisboeta-workbook",
    "region": "中国澳门",
    "city": "澳门",
    "name": "英皇戲院（澳門葡京人）",
    "label": "英皇戲院（澳門葡京人）",
    "format": "IMAX 激光",
    "screen": {
      "width": 24.59,
      "height": 11.8,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 13.52,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 30.189999999999998,
    "ceiling": 15.350000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 23.146 × 10.801 m、466 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%BE%B3%E9%96%80%E8%8B%B1%E7%9A%87%E6%88%B2%E9%99%A2%EF%BC%88%E6%BE%B3%E9%96%80%E8%91%A1%E4%BA%AC%E4%BA%BA%EF%BC%89_IMAX",
    "genericModel": false,
    "caseId": "mo-lisboeta",
    "basis": "workbook",
    "demo": [
      "11-11",
      "11-12"
    ],
    "columns": 26,
    "capacity": 484,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "资料包按 22 排、每排 22 座，参考容量为 466 座。网格座号为模型编号。",
    "seats": Array.from({ length: 22 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-8-workbook",
    "region": "中国大陆",
    "city": "长沙",
    "name": "长沙万达影城（解放路悦荟广场店）",
    "label": "长沙万达影城（解放路悦荟广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.42,
      "height": 11.51,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.33,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.020000000000003,
    "ceiling": 15.06,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "尺寸和容量采用近期公开目录 22.42 × 11.51 m、382 座。",
    "screenSource": "https://yinmuxy.com/halls/3slc0jwv09",
    "genericModel": true,
    "caseId": "cinema-8",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 26,
    "capacity": 396,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 22 座，参考容量为 382 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-9-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（江桥万达广场店）",
    "label": "上海万达影城（江桥万达广场店）",
    "format": "IMAX 激光 XT",
    "screen": {
      "width": 23.21,
      "height": 11.957,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.77,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.810000000000002,
    "ceiling": 15.507000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "票务页列为激光厅，影厅目录标为 IMAX XT。",
    "screenSource": "https://www.maoyan.com/cinema/12",
    "genericModel": true,
    "caseId": "cinema-9",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 26,
    "capacity": 396,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 22 座，参考容量为 378 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-10-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（五角场万达广场店）",
    "label": "上海万达影城（五角场万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.81,
      "height": 12.048,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.55,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.409999999999997,
    "ceiling": 15.598,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 22.96 × 11.5 m、347 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E4%BA%94%E8%A7%92%E5%9C%BA%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-10",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 25,
    "capacity": 357,
    "workbookGrid": {
      "perRow": 21,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 21 座，参考容量为 347 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[21,15,1],[14,8,10],[7,1,19]])
  },
  {
    "id": "cinema-11-workbook",
    "region": "中国大陆",
    "city": "济南",
    "name": "济南万达影城（高新万达广场店）",
    "label": "济南万达影城（高新万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 23.02,
      "height": 11.85,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.66,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.619999999999997,
    "ceiling": 15.4,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%B5%8E%E5%8D%97%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%AB%98%E6%96%B0%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-11",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 25,
    "capacity": 378,
    "workbookGrid": {
      "perRow": 21,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 21 座，参考容量为 360 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[21,15,1],[14,8,10],[7,1,19]])
  },
  {
    "id": "cinema-12-workbook",
    "region": "中国大陆",
    "city": "郑州",
    "name": "郑州万达影城（二七万达广场店）",
    "label": "郑州万达影城（二七万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 23.21,
      "height": 11.7,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.77,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.810000000000002,
    "ceiling": 15.25,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 21.448 × 11.525 m、423 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E9%83%91%E5%B7%9E%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E4%BA%8C%E4%B8%83%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BAIMAX%E6%BF%80%E5%85%89%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-12",
    "basis": "workbook",
    "demo": [
      "10-11",
      "10-12"
    ],
    "columns": 27,
    "capacity": 437,
    "workbookGrid": {
      "perRow": 23,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 19 排、每排 23 座，参考容量为 423 座。网格座号为模型编号。",
    "seats": Array.from({ length: 19 }, () => [[23,17,1],[16,9,10],[8,1,20]])
  },
  {
    "id": "cinema-13-workbook",
    "region": "中国大陆",
    "city": "北京",
    "name": "北京万达影城（首创奥特莱斯/房山店）",
    "label": "北京万达影城（首创奥特莱斯/房山店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.85,
      "height": 11.76,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.57,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.450000000000003,
    "ceiling": 15.31,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%8C%97%E4%BA%AC%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E6%88%BF%E5%B1%B1%E9%A6%96%E5%88%9B%E5%A5%A5%E8%8E%B1%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-13",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 24,
    "capacity": 340,
    "workbookGrid": {
      "perRow": 20,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 20 座，参考容量为 326 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[20,15,1],[14,8,9],[7,1,18]])
  },
  {
    "id": "cinema-14-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（松江万达广场店）",
    "label": "上海万达影城（松江万达广场店）",
    "format": "IMAX 数字",
    "screen": {
      "width": 22.17,
      "height": 12.1,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.19,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.770000000000003,
    "ceiling": 15.65,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E6%9D%BE%E6%B1%9F%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-14",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 26,
    "capacity": 396,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 22 座，参考容量为 395 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-15-workbook",
    "region": "中国大陆",
    "city": "南宁",
    "name": "南宁万达影城（青秀万达广场店）",
    "label": "南宁万达影城（青秀万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.76,
      "height": 11.67,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.52,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 28.36,
    "ceiling": 15.22,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%8D%97%E5%AE%81%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%9D%92%E7%A7%80%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-15",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 27,
    "capacity": 414,
    "workbookGrid": {
      "perRow": 23,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 23 座，参考容量为 412 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[23,17,1],[16,9,10],[8,1,20]])
  },
  {
    "id": "cinema-16-workbook",
    "region": "中国大陆",
    "city": "昆明",
    "name": "昆明万达影城（西山万达广场店）",
    "label": "昆明万达影城（西山万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.13,
      "height": 11.66,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.17,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.729999999999997,
    "ceiling": 15.21,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 21.3 × 11.91 m、352 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%98%86%E6%98%8E%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E8%A5%BF%E5%B1%B1%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-16",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 25,
    "capacity": 357,
    "workbookGrid": {
      "perRow": 21,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 21 座，参考容量为 352 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[21,15,1],[14,8,10],[7,1,19]])
  },
  {
    "id": "sy-athletics-workbook",
    "region": "中国大陆",
    "city": "沈阳",
    "name": "沈阳万达影城（奥体万达广场店）",
    "label": "沈阳万达影城（奥体万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.19,
      "height": 11.61,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.2,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.79,
    "ceiling": 15.16,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%B2%88%E9%98%B3%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%A5%A5%E4%BD%93%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "sy-athletics",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 27,
    "capacity": 414,
    "workbookGrid": {
      "perRow": 23,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 23 座，参考容量为 405 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[23,17,1],[16,9,10],[8,1,20]])
  },
  {
    "id": "cinema-18-workbook",
    "region": "中国大陆",
    "city": "柳州",
    "name": "柳州万达影城（城中万达广场店）",
    "label": "柳州万达影城（城中万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.13,
      "height": 11.58,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.17,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.729999999999997,
    "ceiling": 15.13,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%9F%B3%E5%B7%9E%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%9F%8E%E4%B8%AD%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-18",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 25,
    "capacity": 378,
    "workbookGrid": {
      "perRow": 21,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 21 座，参考容量为 362 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[21,15,1],[14,8,10],[7,1,19]])
  },
  {
    "id": "cinema-19-workbook",
    "region": "中国大陆",
    "city": "大连",
    "name": "大连万达影城（经开万达广场店）",
    "label": "大连万达影城（经开万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 22.01,
      "height": 11.51,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 12.11,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.61,
    "ceiling": 15.06,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%A4%A7%E8%BF%9E%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E7%BB%8F%E5%BC%80%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-19",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 25,
    "capacity": 357,
    "workbookGrid": {
      "perRow": 21,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 21 座，参考容量为 344 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[21,15,1],[14,8,10],[7,1,19]])
  },
  {
    "id": "hk-isq-workbook",
    "region": "中国香港",
    "city": "香港",
    "name": "香港英皇戲院 · 尖沙咀 iSQUARE",
    "label": "香港 iSQUARE",
    "format": "五院 · IMAX 激光厅",
    "screen": {
      "width": 20.94,
      "height": 11.8,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.52,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.54,
    "ceiling": 15.5,
    "wood": [
      0.265,
      0.165,
      0.14
    ],
    "fabric": [
      0.315,
      0.178,
      0.185
    ],
    "screenNote": "采用开业报道 20.94 × 11.80 m，另有不同的测距口径。",
    "screenSource": "https://unwire.hk/2019/12/16/isquareimax/hottopic/walk/",
    "genericModel": false,
    "caseId": "hk-isq",
    "basis": "workbook",
    "demo": [
      "12-10",
      "12-11"
    ],
    "columns": 24,
    "capacity": 460,
    "workbookGrid": {
      "perRow": 20,
      "aisleWidth": 0.9
    },
    "seatNote": "资料包按 23 排、每排 20 座，参考容量为 458 座。网格座号为模型编号。",
    "seats": Array.from({ length: 23 }, () => [[20,15,1],[14,8,9],[7,1,18]])
  },
  {
    "id": "cinema-21-workbook",
    "region": "中国大陆",
    "city": "兰州",
    "name": "兰州万达影城（城关万达广场店）",
    "label": "兰州万达影城（城关万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 21.6,
      "height": 11.39,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.88,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 27.200000000000003,
    "ceiling": 14.940000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%85%B0%E5%B7%9E%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%9F%8E%E5%85%B3%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-21",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 27,
    "capacity": 414,
    "workbookGrid": {
      "perRow": 23,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 23 座，参考容量为 410 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[23,17,1],[16,9,10],[8,1,20]])
  },
  {
    "id": "hk-k11-workbook",
    "region": "中国香港",
    "city": "香港",
    "name": "MCL K11 Art House",
    "label": "MCL K11 Art House",
    "format": "IMAX 激光",
    "screen": {
      "width": 20.7,
      "height": 11.77,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.38,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.299999999999997,
    "ceiling": 15.32,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 20.802 × 11.514 m、368 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E9%A6%99%E6%B8%AFMCL%20CINEMAS%EF%BC%88K11%20Art%20House%EF%BC%89_IMAX",
    "genericModel": false,
    "caseId": "hk-k11",
    "basis": "workbook",
    "demo": [
      "10-10",
      "10-11"
    ],
    "columns": 24,
    "capacity": 380,
    "workbookGrid": {
      "perRow": 20,
      "aisleWidth": 0.9
    },
    "seatNote": "资料包按 19 排、每排 20 座，参考容量为 368 座。网格座号为模型编号。",
    "seats": Array.from({ length: 19 }, () => [[20,15,1],[14,8,9],[7,1,18]])
  },
  {
    "id": "cinema-23-workbook",
    "region": "中国大陆",
    "city": "哈尔滨",
    "name": "哈尔滨万达影城（哈西万达广场店）",
    "label": "哈尔滨万达影城（哈西万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 20.54,
      "height": 11.49,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.3,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.14,
    "ceiling": 15.040000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%93%88%E5%B0%94%E6%BB%A8%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%93%88%E8%A5%BF%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-23",
    "basis": "workbook",
    "demo": [
      "10-11",
      "10-12"
    ],
    "columns": 26,
    "capacity": 418,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 19 排、每排 22 座，参考容量为 404 座。网格座号为模型编号。",
    "seats": Array.from({ length: 19 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-24-workbook",
    "region": "中国大陆",
    "city": "呼和浩特",
    "name": "呼和浩特万达影城（万达广场店）",
    "label": "呼和浩特万达影城（万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 21.24,
      "height": 10.87,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.68,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.839999999999996,
    "ceiling": 14.42,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "容量采用院线资料 398 座，近期目录列为 383 座，需核实统计范围。",
    "screenSource": "https://www.ruyifilm.com/gywm/yclb/hbdq/nmg/0d70bd45965d11e982dc005056835733.html",
    "genericModel": true,
    "caseId": "cinema-24",
    "basis": "workbook",
    "demo": [
      "10-11",
      "10-12"
    ],
    "columns": 26,
    "capacity": 418,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 19 排、每排 22 座，参考容量为 398 座。网格座号为模型编号。",
    "seats": Array.from({ length: 19 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-25-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（周浦万达广场店）",
    "label": "上海万达影城（周浦万达广场店）",
    "format": "IMAX 激光 XT",
    "screen": {
      "width": 20.75,
      "height": 10.8,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.41,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.35,
    "ceiling": 14.350000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "较新的影厅目录列为 IMAX 激光 XT。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%91%A8%E6%B5%A6%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-25",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 22,
    "capacity": 270,
    "workbookGrid": {
      "perRow": 18,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 15 排、每排 18 座，参考容量为 257 座。网格座号为模型编号。",
    "seats": Array.from({ length: 15 }, () => [[18,13,1],[12,7,9],[6,1,17]])
  },
  {
    "id": "cinema-26-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（浦江万达广场店）",
    "label": "上海万达影城（浦江万达广场店）",
    "format": "IMAX 数字",
    "screen": {
      "width": 20.76,
      "height": 10.78,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.42,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 26.36,
    "ceiling": 14.33,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E6%B5%A6%E6%B1%9F%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-26",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 22,
    "capacity": 288,
    "workbookGrid": {
      "perRow": 18,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 16 排、每排 18 座，参考容量为 271 座。网格座号为模型编号。",
    "seats": Array.from({ length: 16 }, () => [[18,13,1],[12,7,9],[6,1,17]])
  },
  {
    "id": "cinema-27-workbook",
    "region": "中国香港",
    "city": "香港",
    "name": "百老匯 MY CINEMA YOHO MALL",
    "label": "百老匯 MY CINEMA YOHO MALL",
    "format": "IMAX 数字",
    "screen": {
      "width": 20.14,
      "height": 11,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.08,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 25.740000000000002,
    "ceiling": 14.55,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 19.871 × 10.335 m、409 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E9%A6%99%E6%B8%AFMY%20CINEMA%20YOHO%20MALL_IMAX",
    "genericModel": true,
    "caseId": "cinema-27",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 27,
    "capacity": 414,
    "workbookGrid": {
      "perRow": 23,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 18 排、每排 23 座，参考容量为 409 座。网格座号为模型编号。",
    "seats": Array.from({ length: 18 }, () => [[23,17,1],[16,9,10],[8,1,20]])
  },
  {
    "id": "cinema-28-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（颛桥龙盛广场店）",
    "label": "上海万达影城（颛桥龙盛广场店）",
    "format": "IMAX 数字",
    "screen": {
      "width": 19.8,
      "height": 10.9,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 10.89,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 25.4,
    "ceiling": 14.450000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%A2%9B%E6%A1%A5%E9%BE%99%E7%9B%9B%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-28",
    "basis": "workbook",
    "demo": [
      "9-11",
      "9-12"
    ],
    "columns": 26,
    "capacity": 374,
    "workbookGrid": {
      "perRow": 22,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 17 排、每排 22 座，参考容量为 372 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[22,16,1],[15,9,10],[8,1,19]])
  },
  {
    "id": "cinema-29-workbook",
    "region": "中国大陆",
    "city": "上海",
    "name": "上海万达影城（宝山万达广场店）",
    "label": "上海万达影城（宝山万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 20.05,
      "height": 10.48,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.03,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 25.65,
    "ceiling": 14.030000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E4%B8%8A%E6%B5%B7%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E5%AE%9D%E5%B1%B1%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-29",
    "basis": "workbook",
    "demo": [
      "7-8",
      "7-9"
    ],
    "columns": 21,
    "capacity": 238,
    "workbookGrid": {
      "perRow": 17,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 14 排、每排 17 座，参考容量为 229 座。网格座号为模型编号。",
    "seats": Array.from({ length: 14 }, () => [[17,13,1],[12,7,8],[6,1,16]])
  },
  {
    "id": "cinema-30-workbook",
    "region": "中国大陆",
    "city": "厦门",
    "name": "厦门万达影城（湖里万达广场店）",
    "label": "厦门万达影城（湖里万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 20.18,
      "height": 10.399,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 11.1,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 25.78,
    "ceiling": 13.949,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 19.54 × 10.058 m、291 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%8E%A6%E9%97%A8%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E6%B9%96%E9%87%8C%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-30",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 23,
    "capacity": 304,
    "workbookGrid": {
      "perRow": 19,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 16 排、每排 19 座，参考容量为 291 座。网格座号为模型编号。",
    "seats": Array.from({ length: 16 }, () => [[19,14,1],[13,8,9],[7,1,17]])
  },
  {
    "id": "cinema-31-workbook",
    "region": "中国香港",
    "city": "香港",
    "name": "影藝戲院（MegaBox）",
    "label": "影藝戲院（MegaBox）",
    "format": "IMAX 激光",
    "screen": {
      "width": 17.538,
      "height": 9.528,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 9.65,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 23.137999999999998,
    "ceiling": 13.078000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "采用 2025 年重开后的激光厅记录。香港戲院商會列为 271 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E9%A6%99%E6%B8%AF%E5%BD%B1%E8%97%9D%E6%88%B2%E9%99%A2%EF%BC%88MegaBox%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-31",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 22,
    "capacity": 288,
    "workbookGrid": {
      "perRow": 18,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 16 排、每排 18 座，参考容量为 271 座。网格座号为模型编号。",
    "seats": Array.from({ length: 16 }, () => [[18,13,1],[12,7,9],[6,1,17]])
  },
  {
    "id": "cinema-32-workbook",
    "region": "中国大陆",
    "city": "贵阳",
    "name": "贵阳万达影城（中大广场店）",
    "label": "贵阳万达影城（中大广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 18.92,
      "height": 9.91,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 10.41,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 24.520000000000003,
    "ceiling": 13.46,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E8%B4%B5%E9%98%B3%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E4%B8%AD%E5%A4%A7%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-32",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 23,
    "capacity": 285,
    "workbookGrid": {
      "perRow": 19,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 15 排、每排 19 座，参考容量为 281 座。网格座号为模型编号。",
    "seats": Array.from({ length: 15 }, () => [[19,14,1],[13,8,9],[7,1,17]])
  },
  {
    "id": "cinema-33-workbook",
    "region": "中国香港",
    "city": "香港",
    "name": "百老匯 B+ Cinema MOKO",
    "label": "百老匯 B+ Cinema MOKO",
    "format": "IMAX 数字",
    "screen": {
      "width": 16.3,
      "height": 9.3,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 8.97,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 21.9,
    "ceiling": 12.850000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "资料包与对照目录存在差异，暂采用原表规格。对照目录列为 16.911 × 8.723 m、264 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E9%A6%99%E6%B8%AFB%2B%20cinema%20MOKO%EF%BC%88%E6%97%BA%E8%A7%92%E6%9D%B1%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "cinema-33",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 22,
    "capacity": 270,
    "workbookGrid": {
      "perRow": 18,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 15 排、每排 18 座，参考容量为 264 座。网格座号为模型编号。",
    "seats": Array.from({ length: 15 }, () => [[18,13,1],[12,7,9],[6,1,17]])
  },
  {
    "id": "bj-cbd-workbook",
    "region": "中国大陆",
    "city": "北京",
    "name": "北京万达影城（CBD万达广场店）",
    "label": "北京万达影城（CBD万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 16.86,
      "height": 8.39,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 9.27,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 22.46,
    "ceiling": 11.940000000000001,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "银幕宽高和容量与对照目录一致。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E5%8C%97%E4%BA%AC%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88CBD%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": false,
    "caseId": "bj-cbd",
    "basis": "workbook",
    "demo": [
      "9-10",
      "9-11"
    ],
    "columns": 24,
    "capacity": 340,
    "workbookGrid": {
      "perRow": 20,
      "aisleWidth": 0.9
    },
    "seatNote": "资料包按 17 排、每排 20 座，参考容量为 328 座。网格座号为模型编号。",
    "seats": Array.from({ length: 17 }, () => [[20,15,1],[14,8,9],[7,1,18]])
  },
  {
    "id": "sz-longgang-workbook",
    "region": "中国大陆",
    "city": "深圳",
    "name": "深圳万达影城（龙岗万达广场店）",
    "label": "深圳万达影城（龙岗万达广场店）",
    "format": "IMAX 激光",
    "screen": {
      "width": 18.64,
      "height": 10.1,
      "bottom": 1.3,
      "curve": 0.5
    },
    "aspect": 1.9,
    "firstRow": 10.25,
    "spacing": 1.1,
    "pitch": 0.56,
    "eyeHeight": 1.12,
    "clearance": 0.12,
    "extraClearance": 0.06,
    "width": 24.240000000000002,
    "ceiling": 13.65,
    "wood": [
      0.22,
      0.18,
      0.14
    ],
    "fabric": [
      0.19,
      0.27,
      0.224
    ],
    "screenNote": "补录公开影厅目录尺寸，容量 276 座。",
    "screenSource": "https://cinema.gaoliang.me/cinema/%E6%B7%B1%E5%9C%B3%E4%B8%87%E8%BE%BE%E5%BD%B1%E5%9F%8E%EF%BC%88%E9%BE%99%E5%B2%97%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89_IMAX",
    "genericModel": true,
    "caseId": "sz-longgang",
    "basis": "workbook",
    "demo": [
      "8-9",
      "8-10"
    ],
    "columns": 23,
    "capacity": 285,
    "workbookGrid": {
      "perRow": 19,
      "aisleWidth": 0.9
    },
    "seatNote": "按参考容量推算 15 排、每排 19 座，参考容量为 276 座。网格座号为模型编号。",
    "seats": Array.from({ length: 15 }, () => [[19,14,1],[13,8,9],[7,1,17]])
  }
];
