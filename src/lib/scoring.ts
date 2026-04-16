// MEOスコアリングロジック

import type {
  PlaceDetails,
  CategoryScore,
  ImprovementTip,
  DiagnosisResult,
  Rank,
  CategoryDetail,
} from "./types";

// --- GBP基本情報（35点） ---
function scoreBasicInfo(place: PlaceDetails): CategoryScore {
  const details: CategoryDetail[] = [];

  // メインカテゴリ（5点）
  const hasPrimaryType = !!place.primaryType;
  details.push({
    label: "メインカテゴリ設定",
    score: hasPrimaryType ? 5 : 0,
    maxScore: 5,
    passed: hasPrimaryType,
  });

  // 営業時間（7点）
  const hasHours =
    !!place.regularOpeningHours &&
    Array.isArray(place.regularOpeningHours.periods) &&
    place.regularOpeningHours.periods.length > 0;
  details.push({
    label: "営業時間の設定",
    score: hasHours ? 7 : 0,
    maxScore: 7,
    passed: hasHours,
  });

  // 電話番号（5点）
  const hasPhone = !!place.internationalPhoneNumber;
  details.push({
    label: "電話番号の登録",
    score: hasPhone ? 5 : 0,
    maxScore: 5,
    passed: hasPhone,
  });

  // WebサイトURL（5点）
  const hasWebsite = !!place.websiteUri;
  details.push({
    label: "WebサイトURL",
    score: hasWebsite ? 5 : 0,
    maxScore: 5,
    passed: hasWebsite,
  });

  // ビジネス説明文（8点: 存在=5, 100文字以上=+3）
  const desc = place.editorialSummary || "";
  const descScore = desc.length === 0 ? 0 : desc.length >= 100 ? 8 : 5;
  details.push({
    label: "ビジネス説明文",
    score: descScore,
    maxScore: 8,
    passed: descScore >= 5,
  });

  // サブカテゴリ（5点: 2個=3, 3個以上=5）
  const typeCount = place.types.length;
  const subCatScore = typeCount >= 3 ? 5 : typeCount >= 2 ? 3 : 0;
  details.push({
    label: "サブカテゴリ設定",
    score: subCatScore,
    maxScore: 5,
    passed: typeCount >= 2,
  });

  const total = details.reduce((sum, d) => sum + d.score, 0);
  return { score: total, max: 35, details };
}

// --- 口コミ（30点） ---
function scoreReviews(place: PlaceDetails): CategoryScore {
  const details: CategoryDetail[] = [];

  // 口コミ数（15点）
  const count = place.userRatingCount || 0;
  let countScore = 0;
  if (count >= 100) countScore = 15;
  else if (count >= 50) countScore = 12;
  else if (count >= 30) countScore = 9;
  else if (count >= 10) countScore = 6;
  else if (count >= 1) countScore = 3;
  details.push({
    label: `口コミ数（${count}件）`,
    score: countScore,
    maxScore: 15,
    passed: count >= 10,
  });

  // 平均評価（10点）
  const rating = place.rating || 0;
  let ratingScore = 0;
  if (rating >= 4.5) ratingScore = 10;
  else if (rating >= 4.3) ratingScore = 8;
  else if (rating >= 4.0) ratingScore = 6;
  else if (rating >= 3.5) ratingScore = 4;
  else if (rating >= 3.0) ratingScore = 2;
  details.push({
    label: `平均評価（${rating.toFixed(1)}）`,
    score: ratingScore,
    maxScore: 10,
    passed: rating >= 4.0,
  });

  // 直近口コミ（5点）- Phase 1は reviews 取得しないので一律3点
  details.push({
    label: "直近の口コミ活動",
    score: 3,
    maxScore: 5,
    passed: true,
  });

  const total = details.reduce((sum, d) => sum + d.score, 0);
  return { score: total, max: 30, details };
}

// --- 写真（15点） ---
function scorePhotos(place: PlaceDetails): CategoryScore {
  const details: CategoryDetail[] = [];

  const photoCount = place.photos.length;
  let photoScore = 0;
  if (photoCount >= 50) photoScore = 15;
  else if (photoCount >= 20) photoScore = 12;
  else if (photoCount >= 10) photoScore = 9;
  else if (photoCount >= 5) photoScore = 6;
  else if (photoCount >= 1) photoScore = 3;
  details.push({
    label: `写真枚数（${photoCount}枚）`,
    score: photoScore,
    maxScore: 15,
    passed: photoCount >= 10,
  });

  return { score: photoScore, max: 15, details };
}

// --- Webサイト（20点 / Phase 1: 最大8点） ---
function scoreWebsite(place: PlaceDetails): CategoryScore {
  const details: CategoryDetail[] = [];

  const hasWebsite = !!place.websiteUri;
  details.push({
    label: "Webサイトの存在",
    score: hasWebsite ? 4 : 0,
    maxScore: 4,
    passed: hasWebsite,
  });

  // Phase 1: モバイル対応・表示速度は未対応（0点扱い）
  details.push({
    label: "モバイル対応",
    score: 0,
    maxScore: 6,
    passed: false,
  });
  details.push({
    label: "表示速度",
    score: 0,
    maxScore: 6,
    passed: false,
  });

  const isHttps = place.websiteUri?.startsWith("https://") ?? false;
  details.push({
    label: "HTTPS対応",
    score: hasWebsite && isHttps ? 4 : 0,
    maxScore: 4,
    passed: hasWebsite && isHttps,
  });

  const total = details.reduce((sum, d) => sum + d.score, 0);
  return { score: total, max: 20, details };
}

// --- ランク判定 ---
function getRank(score: number): Rank {
  if (score >= 80) return "S";
  if (score >= 60) return "A";
  if (score >= 40) return "B";
  return "C";
}

// --- 改善ポイント生成 ---
const IMPROVEMENT_TEMPLATES: Record<
  string,
  (place: PlaceDetails) => ImprovementTip
> = {
  reviews_count: (place) => ({
    title: "口コミ数を増やしましょう",
    description: `現在${place.userRatingCount || 0}件の口コミがあります。来店客にQRコード付きカードを渡すなどして、月10件のペースで口コミを集めることで、マップ検索の上位表示が期待できます。`,
    priority: "high",
    impact: "検索順位への影響: 大",
  }),
  reviews_rating: (place) => ({
    title: "口コミ評価を改善しましょう",
    description: `現在の平均評価は${(place.rating || 0).toFixed(1)}です。低評価の口コミには丁寧に返信し、満足度の高い顧客に口コミをお願いすることで評価が改善します。`,
    priority: "high",
    impact: "来店決定率への影響: 大",
  }),
  photos: (place) => ({
    title: "写真を追加しましょう",
    description: `現在${place.photos.length}枚の写真があります。外観・内観・スタッフ・サービス風景の写真を追加し、最低20枚を目指しましょう。写真が充実した店舗は閲覧数が42%増加するデータがあります。`,
    priority: "high",
    impact: "閲覧数への影響: 大",
  }),
  opening_hours: () => ({
    title: "営業時間を設定しましょう",
    description:
      "営業時間が未設定です。正確な営業時間を設定することで、「今開いている」フィルターで表示されるようになり、来店機会を逃しません。",
    priority: "high",
    impact: "表示機会への影響: 大",
  }),
  phone: () => ({
    title: "電話番号を登録しましょう",
    description:
      "電話番号が未登録です。電話番号を登録すると「電話する」ボタンが表示され、直接の問い合わせにつながります。",
    priority: "medium",
    impact: "問い合わせ率への影響: 中",
  }),
  website: () => ({
    title: "WebサイトURLを登録しましょう",
    description:
      "WebサイトURLが未登録です。自社サイトへのリンクを設定することで、詳細情報の確認や予約につなげられます。",
    priority: "medium",
    impact: "コンバージョンへの影響: 中",
  }),
  description: () => ({
    title: "ビジネス説明文を充実させましょう",
    description:
      "ビジネス説明文が未設定または短すぎます。100文字以上で、提供サービス・強み・対象エリアを含む説明文を作成しましょう。",
    priority: "medium",
    impact: "検索マッチ率への影響: 中",
  }),
  https: () => ({
    title: "WebサイトをHTTPS化しましょう",
    description:
      "WebサイトがHTTPのままです。SSL証明書を導入してHTTPS化することで、Googleの評価が向上し、ユーザーの信頼性も高まります。",
    priority: "low",
    impact: "SEO評価への影響: 中",
  }),
};

function generateImprovements(
  place: PlaceDetails,
  categories: DiagnosisResult["categories"]
): ImprovementTip[] {
  // 得点率が低い項目を優先的に抽出
  const candidates: { key: string; ratio: number }[] = [];

  // 口コミ数
  const reviewCountDetail = categories.reviews.details[0];
  if (reviewCountDetail && reviewCountDetail.score < reviewCountDetail.maxScore) {
    candidates.push({
      key: "reviews_count",
      ratio: reviewCountDetail.score / reviewCountDetail.maxScore,
    });
  }

  // 口コミ評価
  const ratingDetail = categories.reviews.details[1];
  if (ratingDetail && ratingDetail.score < ratingDetail.maxScore * 0.6) {
    candidates.push({
      key: "reviews_rating",
      ratio: ratingDetail.score / ratingDetail.maxScore,
    });
  }

  // 写真
  const photoDetail = categories.photos.details[0];
  if (photoDetail && photoDetail.score < photoDetail.maxScore) {
    candidates.push({
      key: "photos",
      ratio: photoDetail.score / photoDetail.maxScore,
    });
  }

  // 営業時間
  if (!place.regularOpeningHours) {
    candidates.push({ key: "opening_hours", ratio: 0 });
  }

  // 電話番号
  if (!place.internationalPhoneNumber) {
    candidates.push({ key: "phone", ratio: 0 });
  }

  // WebサイトURL
  if (!place.websiteUri) {
    candidates.push({ key: "website", ratio: 0 });
  }

  // ビジネス説明文
  const descDetail = categories.basicInfo.details[4];
  if (descDetail && descDetail.score < descDetail.maxScore) {
    candidates.push({
      key: "description",
      ratio: descDetail.score / descDetail.maxScore,
    });
  }

  // HTTPS
  if (place.websiteUri && !place.websiteUri.startsWith("https://")) {
    candidates.push({ key: "https", ratio: 0 });
  }

  // 得点率が低い順にソート → 上位3つ
  candidates.sort((a, b) => a.ratio - b.ratio);

  return candidates
    .slice(0, 3)
    .map((c) => IMPROVEMENT_TEMPLATES[c.key](place));
}

// --- メイン診断関数 ---
export function diagnose(place: PlaceDetails): DiagnosisResult {
  const basicInfo = scoreBasicInfo(place);
  const reviews = scoreReviews(place);
  const photos = scorePhotos(place);
  const website = scoreWebsite(place);

  const categories = { basicInfo, reviews, photos, website };
  const overallScore =
    basicInfo.score + reviews.score + photos.score + website.score;
  const rank = getRank(overallScore);
  const improvements = generateImprovements(place, categories);

  return {
    storeName: place.displayName,
    address: place.formattedAddress,
    googleMapsUrl: place.googleMapsUri,
    overallScore,
    rank,
    categories,
    improvements,
    diagnosedAt: new Date().toISOString(),
  };
}
