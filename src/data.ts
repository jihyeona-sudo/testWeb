import { Article, StoreItem } from './types';

export const ARTICLES: Article[] = [
  {
    id: 'inca-empire',
    category: 'MAGAZINE',
    title: '내셔널지오그래픽 매거진 6월 호 | 사라진 잉카 제국의 성채를 찾아서',
    description: '안데스 산맥 해발 4,000m의 구름 속에 숨겨진 고대 요새와 찬란한 가치. 미지의 문명이 남긴 유물을 구름 위에서 탐닉하다.',
    longDescription: '안데스 산맥 해발 4,000미터, 자욱한 구름과 깎아지른 절벽 사이에 숨겨진 잉카의 비밀 도시. 이번 발굴은 수세기 동안 사람의 발길이 닿지 않았던 고대 성채의 전모를 드러냅니다. 지상 낙원이라 불린 고대 토목 기술의 정수, 그리고 돌을 자로 잰 듯 끼워 완성한 신전들의 수수께끼를 현장 특파원의 생생한 사진과 발견 일기로 추적합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLtC_VdJIu10E3o_ImVTZ1il_kWg9ikSebdDRium5nUS9F2IXBHNuVfKRS6ajA-7CZ2EdQ62hNaJXhNHw67DdA6Vsm5xt-LVDGKWqzJVe_o03-0_ydD6wB5OKt_QvGS7nqnxfYFYoQvnK8qsxGS0K884vuyleRsWoeA8Vqa3wPV-zymQ-IbdUTSPf2XeyWVqDU3pS_CSTHLrxE_Mi3KqCkRmL6h71knQh0XO2roCrkA22RsmNvt7pj3FUA8',
    photographer: 'Alistair McCready',
    cameraSettings: {
      camera: 'Hasselblad H6D-100c',
      lens: 'HC 3.5/35mm',
      shutterSpeed: '1/250s',
      aperture: 'f/8.0',
      iso: '100',
      location: 'Andes Mountains, Peru'
    },
    publishDate: '2026. 06. 01',
    content: [
      '안데스 산맥의 깊은 가슴속에는 아직도 우리가 이해하지 못한 고대 제국의 마지막 한 페이지가 온전히 잠들어 있었습니다. 구름이 자욱한 절벽 길을 지나 해발 3,980m 고지에 다다랐을 때, 나뭇잎 사이로 수세기 동안 모습을 감췄던 거대한 집단 성벽이 찬란하게 드러났습니다.',
      '발굴팀이 현장에 도착하고 가장 눈에 띄었던 것은 믿기 힘들 정도로 오차 없이 설계된 돌의 끼워 맞춤이었습니다. 잉카인들은 철기나 도구를 사용하지 않고 현무암과 절경 바위를 완벽히 재단하여 신자나 요새를 쌓아 올렸습니다. 칼날 하나조차 들어가지 않는 단단한 정밀함은 현대인들에게 여전한 문명적 사유를 던집니다.',
      '성조들과 천체 관측소를 복원해 나가는 과정에서 가공된 물받이 운반 시스템도 드러났습니다. 한여름 가뭄 시기에도 높은 지대에 있는 도시의 농지를 끊임없이 비옥하게 적시기 위해 이들은 산 정상부터 계단식 경작 구역 전역에 걸쳐 중력을 이용한 수로 네트워크를 확충했습니다.',
      '이번 6월 호에서는 이 신비한 유적지가 어떻게 스페인 정복자들의 피비린내 나는 검을 모면하고 구름 위에 온전히 고독을 고수하며 보존될 수 있었는지 고고학자들의 연구 일기 및 최신 항공 라이다(LiDAR) 스캔 결과를 다각도로 탐구합니다.'
    ]
  },
  {
    id: 'traveler-may',
    category: 'TRAVELER MAGAZINE',
    title: '내셔널지오그래픽 트래블러 매거진 5월호 STILL LIVING',
    description: '고대 문명과 현대 일상이 여전히 숨 쉬고 조화롭게 맞닿은 구시가 구석구석을 걷다.',
    longDescription: '중세의 붉은 벽돌과 햇빛이 스쳐 떨어지는 골목길. 수백 년의 세월 동안 자리를 지켜온 작디작은 찻집과 활기찬 재래시장이 오늘날에도 여전히 고요히 존재합니다. 여행가의 발걸음이 머무는 고전적인 아름다움의 도시 이야기를 사진으로 전합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4-dLxXY_0UBdrCKMUIMgSNSMzg4iKGuW5nXvvKmY4FtuBhmTyBgacSOCDd4L_3QmOz5YjJjYqGFKa9qr5BZzcXcZ6_x4Z8PKg0r_IyaQHe9rHQiZpGbQiASBboejWhGEbbrZfAUMDwFKLVBOBLGG-eEQHUPP6BRwkObWzwqwoaCnjbL4yS_2MXk5YyupQqWYjYYtVVO6TLsLGuseNgokb__dhrJNYXuVEyiJjJqgyRafb-efJu6O_xmO-HkoQ7d6Vdb4P9O-t01px',
    photographer: 'Siddharth Viren',
    cameraSettings: {
      camera: 'Leica M11',
      lens: 'Summilux-M 35 f/1.4 ASPH',
      shutterSpeed: '1/500s',
      aperture: 'f/2.8',
      iso: '200',
      location: 'Fez Medina, Morocco'
    },
    publishDate: '2026. 05. 01',
    content: [
      '모로코 페스의 미로 같은 구시가지(메디나)에 들어선 순간, 시간이라는 개념은 이내 해일처럼 흐려집니다. 좁다란 벽돌 구조물 틈새로 내리쬐는 바위 송곳 같은 강렬한 햇살이 길을 가로지르며 아름다운 그림자극을 펼쳐 놓습니다.',
      '여기 길모퉁이에 한 장인이 대대로 내려오는 염색 기법을 사용해 가죽을 널어 말리고 있습니다. 가락 틈마다 쏟아지는 웃음소리와 상인들의 정겨운 거래 소리가 마치 수백 년 전 골목 분위기를 그대로 현대에 옮겨놓은 듯 여전합니다.',
      '메디나 중심부는 당나귀 이외의 진출이 차단된 순수한 보행지입니다. 고적한 고대 건축 속에 살아가는 현지 주민들의 생동감 넘치는 일상은 이곳이 역사책을 박제한 민속촌이 아니라 여전히 숨을 헐떡이며 역동하는 ‘진짜 삶의 무대’ 임을 증거합니다.'
    ]
  },
  {
    id: 'kids-tiger',
    category: 'KIDS MAGAZINE',
    title: '내셔널지오그래픽 키즈 매거진 2026년 6/7월호 │ 줄무늬가 바뀐 호랑이들',
    description: '어린이 과학 도서의 절대 강자! 숲속의 은밀한 사냥꾼, 아기 호랑이의 기상천외한 모험과 기후 적응기.',
    longDescription: '밀림의 눈빛, 정글의 위엄을 고스란히 담은 아기 호랑이들의 우정과 자연 환경 적응 이야기를 다룹니다. 호랑이의 화려한 줄무늬가 자연 안에서 어떻게 완벽한 위장술을 자랑하는지 어린 친구들의 눈높이에 맞춘 퀴즈와 멋진 고화질 스냅 사진을 대방출합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV3vWK-vxBv8cGIYmWd-69-aX3Y-jDHkjcgHUo1y4X87482hcF3Ht99jdFbBaS8vWpsgb1r2Kz1SWKRXnUjBTC5e_l3MWYvDOSq4xCFgMzZ5QALIGgl8wGNzQ5koPjmjNoqjMg0FYwlRmIWCDDq9LzqTstyA99CB98PQlLeTKb_W1Jxbd65HNNqsYPINlN7bnr1UAJ3O2q7iNotpk1n1kKl20DKHAtBgNqYKMfxXgWb456bE065VNC05RrAoHEVYx5CJxEy5__kAGi',
    photographer: 'Yuka Takahashi',
    cameraSettings: {
      camera: 'Sony Alpha 1',
      lens: 'FE 400mm F2.8 GM OSS',
      shutterSpeed: '1/1600s',
      aperture: 'f/4.0',
      iso: '400',
      location: 'Ranthambore National Park, India'
    },
    publishDate: '2026. 06. 15',
    content: [
      '무성한 이파리 뒤에 몸을 납작하게 엎드린 아기 호랑이 루카를 보세요! 주황색 털 위에 선명하게 그어진 우아한 검은 줄무늬는 단순히 멋있게 보이기 위해서가 아니랍니다. 햇살이 풀숲 사이로 들어오며 생기는 어두운 그림자와 완벽하게 구분이 힘들 정도의 보호색 역할을 해준답니다.',
      '세계의 기후가 급작스레 따뜻해지며 호랑이들의 정글 생태계도 많은 변화에 힘겹게 대처하고 있습니다. 먹이를 구하는 구역이 좁아지자 루카와 그의 엄마는 새로운 위장 기법과 바위산의 지형지물을 활용하는 사냥술을 더 날카롭게 연마해야 했습니다.',
      '키즈 6/7월호 특집에서는 정밀한 생태 분석 다이어리와 귀여운 접이식 호랑이 페이퍼 토이, 그리고 호랑이 울음소리의 저주파 과학 원리를 흥미진진한 놀이를 통해 이해할 수 있습니다.'
    ]
  },
  {
    id: 'abyss-deepmide',
    category: 'OCEAN DISCOVERY',
    title: '심연의 포식자들 | 태평양 마리아나 해구 10,000m 기록',
    description: '심연 속의 찬란한 불빛. 해가 전혀 들지 않는 영하의 심해 구역에서 발산하는 독창적인 발광 생명체들의 광택제.',
    longDescription: '지구상 가장 깊고 추운 곳, 고압의 환경 속에서 생물학적 기적을 일궈낸 생명체들을 조명합니다. 심해 탐사 잠수정 삼박자가 담아낸 전율 깊은 해저 열수구의 장엄함.',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLu45AQBvxAaPY5E6ImcNyP8TL_snVEcKDBpGMIPV2pzTIqFvUn98NJJo-xWnRv13He_gTyITdaT-pU8zHux-gvXLZXdCBJylqCzm13MjzQZReF22E2BvyTfqknByIgM3N44e4MiJE08Jow2OcvfYQba3FykVRIPPWkmmJrbTOnXBjltMgYC37VQIJVhOgB-ka34vANuR5mKRUbem1J8__82y8Kv7PTovG9_N9JopphkaLW8s2xUdIoW_RoO',
    photographer: 'Jameson Cameron',
    cameraSettings: {
      camera: 'DeepSea Red Dragon 8K',
      lens: 'Nikon Custom UnderWater Dual Prime',
      shutterSpeed: '1/60s',
      aperture: 'f/1.8',
      iso: '3200',
      location: 'Mariana Trench, Pacific'
    },
    publishDate: '2026. 03. 22',
    content: [
      '인간의 손길과 빛 한 웅큼 절대 닿을 것 같지 않았던 해저 깊고도 차가운 마리아나 해구. 약 9,800m 밑바닥 근처를 지나던 잠수정 선체 라이트 앞으로 아름다운 초록색 빛을 반짝이는 해파리 문어 무리가 신비롭게 날아들었습니다.',
      '엄청난 기압 하에서도 신체 장기가 뒤틀리거나 터지지 않고 오히려 투명하고 가볍게 진화한 뼈는 심해 유기체 진화의 놀라운 유연함을 과시합니다. 이들은 산소 없이도 열수구 주변의 메탄과 무기 광물 화합물을 양분 삼아 독특한 생태 고리를 완벽히 보존하고 있습니다.'
    ]
  }
];

export const PRODUCTS: StoreItem[] = [
  {
    id: 'natgeo-apparel-shirt',
    category: 'APPAREL',
    title: '내셔널지오그래픽 어패럴 26 Summer NRN 코튼 워크 셔츠',
    price: '₩89,000',
    numericPrice: 89000,
    description: '친환경 리사이클 마 섬유를 함유하여 시원하면서도 튼튼한 자연친화 아웃도어 유틸리티 워크 셔츠. 가슴에 새겨진 내셔널지오그래픽 프레임 자수가 독특한 탐사 감성을 선사합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBl74CN6X6MKCj-2N-wWo61Yw2VLMhjNDYZkt3mGLWLY87i444LZ3HsfmMUdRaqQekCvNMG5vIftYL5cl7wFXIdHQB4NqMS9Isegk9JKZfJhHKzLvRA4cV6-Juv-Bx1-xHChbow0NEZXo_gwNS65KGGQQjUhLfWkJvwEEcFbGxF0dVnnkbbCMUUwhT2O7J348zvuE4mICHylyFDbq60XwuFCsxaBX8aMl19si7nuWjiBpM2BuGB3SbxnbU69a4BlxOiJPHOk_072B7Y',
    specs: [
      '소재: 오가닉 코튼 70%, 리사이클 아마(linen) 30%',
      '피팅감: 세미 오버핏 칼라형 기모',
      '색상: 아스팔트 블랙, 카키 그린, 샌드 브라운',
      '기능: 자외선 보호 UPF 50+, 빠른 습기 흡수 및 건조',
      '어깨 부분 고리를 통해 물통이나 카라비너 거치 가능'
    ]
  },
  {
    id: 'magnetic-battery',
    category: 'MOBILE ACCESSORY',
    title: '마그네틱 무선충전 10000mAh 보조배터리 NG-PB10',
    price: '₩59,000',
    numericPrice: 59000,
    description: '맥세이프 완벽 밀착 및 강력 스탠드 거치 지원. 아웃도어 탐사 중에도 바람과 흔들림 속에 스마트폰을 놓치지 않고 15W 고속 무선 충전을 원활히 완료하는 견고한 탐사장비.',
    hasCustomIcon: true,
    iconName: 'battery',
    specs: [
      '용량: 10,000mAh / 37Wh',
      '입출력 단자: USB-C 입출력 겸용 20W PD 단자',
      '맥세이프 고정력: 12N의 아주 강력한 네오디뮴 자석 설계',
      '무광택 카본 라이트 쉘로 긁힘 및 고온 방지 설계',
      '안전 기능: 과전류 방지, 단락 안전 방전 회로, 화재 방지 배터리 팩 설계'
    ]
  },
  {
    id: 'action-cam',
    category: 'ACTION CAM',
    title: '내셔널지오그래픽 디스커버리 4K 액션캠 테라-100',
    price: '₩249,000',
    numericPrice: 249000,
    description: '작지만 가장 넓은 자연을 위대하게 기록하는 필드 고내구성 스포츠 액션 카메라. 수심 30m 방수 케이스와 고주파 손떨림 방지 3.0 탑재.',
    hasCustomIcon: true,
    iconName: 'camera',
    specs: [
      '해상도: 4K Ultra HD at 60fps / 20MP 해안 스틸 컷',
      '초광각: 170도 와이드 앵글 피쉬아이 보정 렌즈 적용',
      '배터리: 1050mAh 이중 모듈 (최대 120분 지속 녹화)',
      'Wi-Fi 탑재: 모바일 앱 연계 즉시 무선 라이브 모니터링',
      '기본 번들: 헬멧 마운트, 자전거 거치 프레임, 방수 쉴드 가방 패키지 포함'
    ]
  }
];

export const PHOTO_SANDBOX_LIST = [
  {
    id: 'photo-1',
    title: '빙벽을 오르는 극지 모험가',
    location: 'Skaftafell Glacier, Iceland',
    photographer: 'Jimmy Chin',
    defaultAperture: 'f/4.0',
    defaultIso: '200',
    defaultShutter: '1/1000s',
    baseImg: 'https://lh3.googleusercontent.com/aida/AP1WRLu45AQBvxAaPY5E6ImcNyP8TL_snVEcKDBpGMIPV2pzTIqFvUn98NJJo-xWnRv13He_gTyITdaT-pU8zHux-gvXLZXdCBJylqCzm13MjzQZReF22E2BvyTfqknByIgM3N44e4MiJE08Jow2OcvfYQba3FykVRIPPWkmmJrbTOnXBjltMgYC37VQIJVhOgB-ka34vANuR5mKRUbem1J8__82y8Kv7PTovG9_N9JopphkaLW8s2xUdIoW_RoO',
    description: '조리개를 넓혀 빙산과 인물이 입체적으로 살아나게 설정한 고기능 익스트림 포토그래피.'
  },
  {
    id: 'photo-2',
    title: '사라진 도시의 침묵',
    location: 'Machu Picchu, Peru',
    photographer: 'Alistair McCready',
    defaultAperture: 'f/8.0',
    defaultIso: '100',
    defaultShutter: '1/250s',
    baseImg: 'https://lh3.googleusercontent.com/aida/AP1WRLtC_VdJIu10E3o_ImVTZ1il_kWg9ikSebdDRium5nUS9F2IXBHNuVfKRS6ajA-7CZ2EdQ62hNaJXhNHw67DdA6Vsm5xt-LVDGKWqzJVe_o03-0_ydD6wB5OKt_QvGS7nqnxfYFYoQvnK8qsxGS0K884vuyleRsWoeA8Vqa3wPV-zymQ-IbdUTSPf2XeyWVqDU3pS_CSTHLrxE_Mi3KqCkRmL6h71knQh0XO2roCrkA22RsmNvt7pj3FUA8',
    description: '심도 있는 발굴 기록을 위해 조리개 값을 늘려 배경 전체의 디테일을 선명히 확보했습니다.'
  },
  {
    id: 'photo-3',
    title: '태고의 정감, 고대 정글의 맹수',
    location: 'Ranthambore, India',
    photographer: 'Yuka Takahashi',
    defaultAperture: 'f/2.8',
    defaultIso: '400',
    defaultShutter: '1/1600s',
    baseImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV3vWK-vxBv8cGIYmWd-69-aX3Y-jDHkjcgHUo1y4X87482hcF3Ht99jdFbBaS8vWpsgb1r2Kz1SWKRXnUjBTC5e_l3MWYvDOSq4xCFgMzZ5QALIGgl8wGNzQ5koPjmjNoqjMg0FYwlRmIWCDDq9LzqTstyA99CB98PQlLeTKb_W1Jxbd65HNNqsYPINlN7bnr1UAJ3O2q7iNotpk1n1kKl20DKHAtBgNqYKMfxXgWb456bE065VNC05RrAoHEVYx5CJxEy5__kAGi',
    description: '피사체의 매서운 눈빛을 순간적으로 정착하기 위해 매우 빠른 셔터 속도와 개방 조리개를 결합하였습니다.'
  }
];
