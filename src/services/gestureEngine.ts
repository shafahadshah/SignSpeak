// src/services/gestureEngine.ts

export type Landmark = { x: number; y: number; z?: number };

export interface GestureDetail {
  emoji: string;
  name: string;
  desc: string;
  category: "Letters" | "Numbers" | "Phrases" | "Two-Handed";
}

// All 100+ gestures details to be shown in the UI guide
export const ALL_GESTURES: GestureDetail[] = [
  // Letters A-Z (26)
  { emoji: "🔤", name: "Letter A", desc: "Curled fist with thumb resting flat on the index finger side", category: "Letters" },
  { emoji: "🔤", name: "Letter B", desc: "Flat open hand with fingers together, thumb folded across palm", category: "Letters" },
  { emoji: "🔤", name: "Letter C", desc: "Fingers and thumb curved to form a cup or C-shape", category: "Letters" },
  { emoji: "🔤", name: "Letter D", desc: "Index finger straight up, other fingers curved to touch the thumb tip", category: "Letters" },
  { emoji: "🔤", name: "Letter E", desc: "All fingers curled tight with fingertips touching the thumb folded horizontally", category: "Letters" },
  { emoji: "🔤", name: "Letter F", desc: "Index and thumb tips touching to form a circle, other three fingers up and spread", category: "Letters" },
  { emoji: "🔤", name: "Letter G", desc: "Index finger and thumb pointing straight out sideways, parallel to each other", category: "Letters" },
  { emoji: "🔤", name: "Letter H", desc: "Index and middle fingers extended straight horizontally, other fingers curled", category: "Letters" },
  { emoji: "🔤", name: "Letter I", desc: "Pinky finger pointing straight up, other fingers curled into a fist", category: "Letters" },
  { emoji: "🔤", name: "Letter J", desc: "Pinky finger extended up, tracing a hook shape in the air", category: "Letters" },
  { emoji: "🔤", name: "Letter K", desc: "Index and middle fingers pointing up (V-shape), thumb touching index joint", category: "Letters" },
  { emoji: "🔤", name: "Letter L", desc: "Index finger straight up, thumb pointing sideways forming an L-shape", category: "Letters" },
  { emoji: "🔤", name: "Letter M", desc: "Fist with the thumb tucked under the index, middle, and ring fingers", category: "Letters" },
  { emoji: "🔤", name: "Letter N", desc: "Fist with the thumb tucked under the index and middle fingers", category: "Letters" },
  { emoji: "🔤", name: "Letter O", desc: "Fingers curved with all tips touching the thumb to form a circle", category: "Letters" },
  { emoji: "🔤", name: "Letter P", desc: "Index and middle fingers extended pointing down, thumb touching index joint", category: "Letters" },
  { emoji: "🔤", name: "Letter Q", desc: "Index and thumb extended pointing straight down, parallel to each other", category: "Letters" },
  { emoji: "🔤", name: "Letter R", desc: "Index and middle fingers extended and crossed over each other", category: "Letters" },
  { emoji: "🔤", name: "Letter S", desc: "Tight fist with the thumb wrapped across the front of the fingers", category: "Letters" },
  { emoji: "🔤", name: "Letter T", desc: "Fist with the thumb tucked under the index finger, pointing up", category: "Letters" },
  { emoji: "🔤", name: "Letter U", desc: "Index and middle fingers extended straight up and touching", category: "Letters" },
  { emoji: "🔤", name: "Letter V", desc: "Index and middle fingers extended straight up and spread (V-shape)", category: "Letters" },
  { emoji: "🔤", name: "Letter W", desc: "Index, middle, and ring fingers extended and spread, thumb touching pinky", category: "Letters" },
  { emoji: "🔤", name: "Letter X", desc: "Index finger bent into a hook, other fingers curled into a fist", category: "Letters" },
  { emoji: "🔤", name: "Letter Y", desc: "Thumb and pinky finger extended, middle three fingers curled down", category: "Letters" },
  { emoji: "🔤", name: "Letter Z", desc: "Index finger extended, drawing a Z-shape in the air", category: "Letters" },
  // Numbers 0-9 (10)
  { emoji: "🔢", name: "Number 0", desc: "Tight curled fist with the thumb tucked over the fingers", category: "Numbers" },
  { emoji: "🔢", name: "Number 1", desc: "Index finger pointing up, other three fingers curled, thumb tucked", category: "Numbers" },
  { emoji: "🔢", name: "Number 2", desc: "Index and middle fingers pointing up, other fingers curled, thumb tucked", category: "Numbers" },
  { emoji: "🔢", name: "Number 3", desc: "Thumb, index, and middle fingers extended, ring and pinky curled", category: "Numbers" },
  { emoji: "🔢", name: "Number 4", desc: "Index, middle, ring, and pinky extended straight up, thumb tucked across palm", category: "Numbers" },
  { emoji: "🔢", name: "Number 5", desc: "All 5 fingers extended and spread apart", category: "Numbers" },
  { emoji: "🔢", name: "Number 6", desc: "Thumb and pinky tips touching, index, middle, and ring extended up", category: "Numbers" },
  { emoji: "🔢", name: "Number 7", desc: "Thumb and ring finger tips touching, index, middle, and pinky extended up", category: "Numbers" },
  { emoji: "🔢", name: "Number 8", desc: "Thumb and middle finger tips touching, index, ring, and pinky extended up", category: "Numbers" },
  { emoji: "🔢", name: "Number 9", desc: "Thumb and index finger tips touching, middle, ring, and pinky extended up", category: "Numbers" },
  // Single-hand Words/Phrases (38)
  { emoji: "👋", name: "Hello", desc: "Open hand facing forward, fingers spread wide", category: "Phrases" },
  { emoji: "👋", name: "Goodbye", desc: "Open hand waving side-to-side", category: "Phrases" },
  { emoji: "🙏", name: "Thank You", desc: "Open hand moving downwards/forwards from chin", category: "Phrases" },
  { emoji: "🙌", name: "Please", desc: "Flat hand rubbing or moving flat low on chest", category: "Phrases" },
  { emoji: "🤝", name: "Sorry", desc: "Fist rubbing chest in circular motion", category: "Phrases" },
  { emoji: "👍", name: "Good / Yes", desc: "Thumb up, other fingers curled tight", category: "Phrases" },
  { emoji: "👎", name: "Bad / No", desc: "Thumb down, other fingers curled tight", category: "Phrases" },
  { emoji: "👌", name: "OK", desc: "Thumb and index tips touching, others extended up", category: "Phrases" },
  { emoji: "🤟", name: "I Love You", desc: "Thumb, index, and pinky up; middle and ring curled down", category: "Phrases" },
  { emoji: "🤘", name: "Rock On", desc: "Index and pinky up, others curled, thumb tucked across middle", category: "Phrases" },
  { emoji: "🤙", name: "Call Me", desc: "Thumb and pinky up, other 3 fingers curled", category: "Phrases" },
  { emoji: "💧", name: "Water", desc: "Index, middle, and ring up (W-shape), thumb tucked", category: "Phrases" },
  { emoji: "🥤", name: "Drink", desc: "Hand curved in C-shape, tilting towards mouth", category: "Phrases" },
  { emoji: "🍽️", name: "Eat / Food", desc: "Fingertips bunched together, moving towards mouth", category: "Phrases" },
  { emoji: "❓", name: "What?", desc: "Fingertips pinched together pointing downwards", category: "Phrases" },
  { emoji: "🛑", name: "Stop", desc: "Open palm facing camera, fingers together", category: "Phrases" },
  { emoji: "⏳", name: "Wait", desc: "Index finger up, thumb tucked, hand held steady", category: "Phrases" },
  { emoji: "✌️", name: "Peace", desc: "Index and middle up and spread, others curled", category: "Phrases" },
  { emoji: "🤞", name: "Fingers Crossed", desc: "Index and middle up and crossed, others curled", category: "Phrases" },
  { emoji: "💰", name: "Money", desc: "Thumb and index wiggling/rubbing together", category: "Phrases" },
  { emoji: "👉", name: "Finger Gun", desc: "Index pointing forward, thumb up, others curled", category: "Phrases" },
  { emoji: "🅻", name: "L-Shape", desc: "Index up, thumb out to the side forming an L", category: "Phrases" },
  { emoji: "👌", name: "Little / Small", desc: "Thumb and index close together, showing a tiny gap", category: "Phrases" },
  { emoji: "👈", name: "Left", desc: "Index finger pointing to the left", category: "Phrases" },
  { emoji: "👉", name: "Right", desc: "Index finger pointing to the right", category: "Phrases" },
  { emoji: "👆", name: "Up", desc: "Index finger pointing straight up high", category: "Phrases" },
  { emoji: "👇", name: "Down", desc: "Index finger pointing straight down low", category: "Phrases" },
  { emoji: "👉", name: "You", desc: "Index finger pointing directly at the camera", category: "Phrases" },
  { emoji: "👈", name: "Me / I", desc: "Index finger pointing at chest", category: "Phrases" },
  { emoji: "👤", name: "They", desc: "Index finger pointing to the side away from body", category: "Phrases" },
  { emoji: "☀️", name: "Sun", desc: "Index and thumb forming a circle high up", category: "Phrases" },
  { emoji: "🌙", name: "Moon", desc: "C-shape hand held near eye level", category: "Phrases" },
  { emoji: "👨", name: "Father", desc: "Thumb of spread hand touching forehead", category: "Phrases" },
  { emoji: "👩", name: "Mother", desc: "Thumb of spread hand touching chin", category: "Phrases" },
  { emoji: "💭", name: "Think", desc: "Index finger touching temple or forehead", category: "Phrases" },
  { emoji: "💡", name: "Understand", desc: "Fist near forehead, index finger flicking straight up", category: "Phrases" },
  { emoji: "🔥", name: "Hot", desc: "Open hand waving rapidly in front of mouth", category: "Phrases" },
  { emoji: "❄️", name: "Cold", desc: "Fists held close to body, shaking slightly", category: "Phrases" },
  { emoji: "🤤", name: "Hungry", desc: "C-shape hand sliding down throat and chest", category: "Phrases" },
  { emoji: "👅", name: "Thirsty", desc: "Index finger tracing down throat", category: "Phrases" },
  { emoji: "🙅", name: "Don't / No", desc: "Index finger waving left-to-right rapidly", category: "Phrases" },
  // Two-handed gestures (17)
  { emoji: "🏠", name: "Home / House", desc: "Tips of open hands touching at angle to form a roof", category: "Two-Handed" },
  { emoji: "🏫", name: "School", desc: "Clapping hands perpendicularly twice", category: "Two-Handed" },
  { emoji: "💼", name: "Work", desc: "Dominant wrist tapping non-dominant wrist twice", category: "Two-Handed" },
  { emoji: "⏰", name: "Time", desc: "Index of one hand tapping back of other wrist", category: "Two-Handed" },
  { emoji: "🤝", name: "Friend", desc: "Hooking index fingers of both hands together", category: "Two-Handed" },
  { emoji: "👶", name: "Baby", desc: "Cradling arms as if holding a baby", category: "Two-Handed" },
  { emoji: "📖", name: "Book", desc: "Palms together, then opening like a book", category: "Two-Handed" },
  { emoji: "👐", name: "Open", desc: "Flat hands starting together and moving apart sideways", category: "Two-Handed" },
  { emoji: "🙌", name: "Close", desc: "Flat hands starting apart and bringing them together", category: "Two-Handed" },
  { emoji: "❤️", name: "Heart", desc: "Thumbs and index fingers of both hands touching to form a heart", category: "Two-Handed" },
  { emoji: "🆘", name: "Help", desc: "Thumbs up hand resting on flat open palm of other hand", category: "Two-Handed" },
  { emoji: "👥", name: "Family", desc: "Both hands forming F-shapes, circling to touch thumbs/pinkies", category: "Two-Handed" },
  { emoji: "🌍", name: "World", desc: "Hands circling around each other in spherical motion", category: "Two-Handed" },
  { emoji: "⚖️", name: "Equal / Same", desc: "Both index fingers pointing forward, held side-by-side touching", category: "Two-Handed" },
  { emoji: "➕", name: "Plus / Cross", desc: "Index fingers crossed to form a plus symbol", category: "Two-Handed" },
  { emoji: "👐", name: "Share", desc: "One hand flat, opposite hand chopping back and forth across it", category: "Two-Handed" },
  { emoji: "👏", name: "Clap", desc: "Hands clapping together repeatedly", category: "Two-Handed" },
  { emoji: "🤲", name: "Pray", desc: "Palms pressed flat against each other pointing up", category: "Two-Handed" },
  { emoji: "🔄", name: "Together", desc: "Both hands curled in fists, touching circles", category: "Two-Handed" },
  { emoji: "🔀", name: "Separate", desc: "Fists starting together, then pulling apart sideways", category: "Two-Handed" },
  { emoji: "⚠️", name: "Danger", desc: "Two fists crossed at wrists in front of chest", category: "Two-Handed" },
  { emoji: "❤️", name: "Love", desc: "Both arms crossed over chest in X shape", category: "Two-Handed" },
];

// Helper calculations
const dist = (a: Landmark, b: Landmark) =>
  Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + ((a.z ?? 0) - (b.z ?? 0)) ** 2);

const dist2D = (a: Landmark, b: Landmark) =>
  Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);

// Wrapper to support metric callback logging
export function detectGesture(
  multiHandLandmarks: Landmark[][],
  mode: "gesture" | "spelling",
  history: { landmarks: Landmark[][]; time: number }[],
  onMetrics?: (metrics: {
    result: string | null;
    numHands: number;
    palmSize: number;
    thumb: string;
    index: string;
    middle: string;
    ring: string;
    pinky: string;
    wristY: number;
  }) => void
): string | null {
  const result = detectGestureInternal(multiHandLandmarks, mode, history);

  if (onMetrics && multiHandLandmarks && multiHandLandmarks.length > 0) {
    const landmarks = multiHandLandmarks[0];
    const wrist = landmarks[0];
    const thumbTip = landmarks[4];
    const indexMCP = landmarks[5];
    const indexTip = landmarks[8];
    const middleMCP = landmarks[9];
    const middleTip = landmarks[12];
    const ringMCP = landmarks[13];
    const ringTip = landmarks[16];
    const pinkyMCP = landmarks[17];
    const pinkyTip = landmarks[20];

    const palmSize = dist(wrist, middleMCP);

    if (palmSize >= 0.01) {
      const indexExt = dist(indexTip, indexMCP) > palmSize * 0.75;
      const indexCurl = dist(indexTip, indexMCP) < palmSize * 0.4;
      
      const middleExt = dist(middleTip, middleMCP) > palmSize * 0.75;
      const middleCurl = dist(middleTip, middleMCP) < palmSize * 0.4;
      
      const ringExt = dist(ringTip, ringMCP) > palmSize * 0.75;
      const ringCurl = dist(ringTip, ringMCP) < palmSize * 0.4;
      
      const pinkyExt = dist(pinkyTip, pinkyMCP) > palmSize * 0.75;
      const pinkyCurl = dist(pinkyTip, pinkyMCP) < palmSize * 0.4;

      const thumbExtended = dist(thumbTip, indexMCP) > palmSize * 0.65;
      const thumbTucked = dist(thumbTip, indexMCP) < palmSize * 0.42 || dist(thumbTip, ringMCP) < palmSize * 0.45;
      const thumbSideExtend = thumbExtended && Math.abs(thumbTip.x - indexMCP.x) > palmSize * 0.35;
      const thumbUp = (landmarks[2].y - thumbTip.y) > palmSize * 0.3 && thumbExtended;
      const thumbDown = (thumbTip.y - wrist.y) > palmSize * 0.3 && thumbExtended;

      let thumbDesc = "Unknown";
      if (thumbUp) thumbDesc = "Up";
      else if (thumbDown) thumbDesc = "Down";
      else if (thumbSideExtend) thumbDesc = "Side";
      else if (thumbExtended) thumbDesc = "Extended";
      else if (thumbTucked) thumbDesc = "Tucked";

      const indexDesc = indexExt ? "Extended" : indexCurl ? "Curled" : "Mid";
      const middleDesc = middleExt ? "Extended" : middleCurl ? "Curled" : "Mid";
      const ringDesc = ringExt ? "Extended" : ringCurl ? "Curled" : "Mid";
      const pinkyDesc = pinkyExt ? "Extended" : pinkyCurl ? "Curled" : "Mid";

      onMetrics({
        result,
        numHands: multiHandLandmarks.length,
        palmSize,
        thumb: thumbDesc,
        index: indexDesc,
        middle: middleDesc,
        ring: ringDesc,
        pinky: pinkyDesc,
        wristY: wrist.y
      });
    }
  }
  return result;
}

function detectGestureInternal(
  multiHandLandmarks: Landmark[][],
  mode: "gesture" | "spelling",
  history: { landmarks: Landmark[][]; time: number }[]
): string | null {
  if (!multiHandLandmarks || multiHandLandmarks.length === 0) {
    console.log('detectGesture: no landmarks provided', { multiHandLandmarks });
    return null;
  }

  const numHands = multiHandLandmarks.length;
  console.log('detectGesture: numHands', numHands, 'mode', mode);

  // ── TWO-HAND GESTURES ──
  if (numHands >= 2) {
    const h1 = multiHandLandmarks[0];
    const h2 = multiHandLandmarks[1];

    const h1Wrist = h1[0];
    const h2Wrist = h2[0];
    const h1Palm = dist(h1Wrist, h1[9]);
    const h2Palm = dist(h2Wrist, h2[9]);

    if (h1Palm < 0.01 || h2Palm < 0.01) return null;

    // Tips
    const h1IndexTip = h1[8];
    const h2IndexTip = h2[8];
    const h1ThumbTip = h1[4];
    const h2ThumbTip = h2[4];
    const h1MiddleTip = h1[12];
    const h2MiddleTip = h2[12];
    const h1PinkyTip = h1[20];
    const h2PinkyTip = h2[20];

    // Home / House: Tips of fingers touch, forming a roof, wrists apart
    const indexTipsClose = dist2D(h1IndexTip, h2IndexTip) < h1Palm * 0.4;
    const middleTipsClose = dist2D(h1MiddleTip, h2MiddleTip) < h1Palm * 0.4;
    const wristsApart = dist2D(h1Wrist, h2Wrist) > h1Palm * 1.5;
    const handsAngledDown = h1IndexTip.y < h1Wrist.y && h2IndexTip.y < h2Wrist.y;
    if (indexTipsClose && middleTipsClose && wristsApart && handsAngledDown) {
      return "🏠 Home / House";
    }

    // Friend: Hooking index fingers together
    const indexTipToMCP1 = dist2D(h1IndexTip, h2[5]) < h1Palm * 0.6;
    const indexTipToMCP2 = dist2D(h2IndexTip, h1[5]) < h1Palm * 0.6;
    const indexBunched = dist2D(h1IndexTip, h2IndexTip) < h1Palm * 0.5;
    if (indexBunched && (indexTipToMCP1 || indexTipToMCP2)) {
      return "🤝 Friend";
    }

    // Help: One hand flat, opposite hand thumb up resting on it
    // Check if one hand is flat (all fingers extended) and the other is a fist with thumb up
    const isFlat = (h: Landmark[], pSize: number) => 
      dist(h[8], h[5]) > pSize * 0.7 && dist(h[12], h[9]) > pSize * 0.7 && dist(h[16], h[13]) > pSize * 0.7;
    const isThumpUpFist = (h: Landmark[], pSize: number) => 
      (h[2].y - h[4].y) > pSize * 0.4 && dist(h[8], h[5]) < pSize * 0.4 && dist(h[12], h[9]) < pSize * 0.4;

    if ((isFlat(h1, h1Palm) && isThumpUpFist(h2, h2Palm) && dist2D(h2Wrist, h1MiddleTip) < h1Palm * 0.8) ||
        (isFlat(h2, h2Palm) && isThumpUpFist(h1, h1Palm) && dist2D(h1Wrist, h2MiddleTip) < h2Palm * 0.8)) {
      return "🆘 Help";
    }

    // Book: Palms together, then open
    const palmsFacingEachOther = Math.abs(h1Wrist.y - h2Wrist.y) < h1Palm * 0.5;
    const palmsTouch = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.6 && dist2D(h1MiddleTip, h2MiddleTip) < h1Palm * 0.6;
    const palmsOpenApart = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.8 && dist2D(h1MiddleTip, h2MiddleTip) > h1Palm * 1.2;
    if (palmsFacingEachOther && (palmsTouch || palmsOpenApart)) {
      return "📖 Book";
    }

    // Heart: Thumbs touch, index fingers touch curved
    const thumbsTouch = dist2D(h1ThumbTip, h2ThumbTip) < h1Palm * 0.4;
    const indexTouch = dist2D(h1IndexTip, h2IndexTip) < h1Palm * 0.4;
    const fingersPointDown = h1IndexTip.y > h1Wrist.y && h2IndexTip.y > h2Wrist.y;
    if (thumbsTouch && indexTouch && fingersPointDown) {
      return "❤️ Heart";
    }

    // Equal / Same: Index fingers pointing forward and touching parallel
    const bothIndexExtended = dist(h1IndexTip, h1[5]) > h1Palm * 0.7 && dist(h2IndexTip, h2[5]) > h2Palm * 0.7;
    const otherFingersCurled = dist(h1[12], h1[9]) < h1Palm * 0.4 && dist(h2[12], h2[9]) < h2Palm * 0.4;
    const indicesTouch = dist2D(h1IndexTip, h2IndexTip) < h1Palm * 0.4 && dist2D(h1[5], h2[5]) < h1Palm * 0.5;
    if (bothIndexExtended && otherFingersCurled && indicesTouch) {
      return "⚖️ Equal / Same";
    }

    // Plus / Cross: Index fingers crossing perpendicularly
    const indicesCrossed = dist2D(h1IndexTip, h2[6]) < h1Palm * 0.3 && dist2D(h2IndexTip, h1[6]) < h2Palm * 0.3;
    if (bothIndexExtended && otherFingersCurled && indicesCrossed) {
      return "➕ Plus / Cross";
    }

    // Open: Flat hands together moving apart
    const bothFlat = isFlat(h1, h1Palm) && isFlat(h2, h2Palm);
    const movingApart = dist2D(h1Wrist, h2Wrist) > h1Palm * 1.5;
    if (bothFlat && movingApart) {
      return "👐 Open";
    }

    // Close: Flat hands starting apart, coming together
    const movingClose = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.8 && dist2D(h1IndexTip, h2IndexTip) < h1Palm * 0.8;
    if (bothFlat && movingClose) {
      return "🙌 Close";
    }

    // Clap: Palms clashing
    if (dist2D(h1[9], h2[9]) < h1Palm * 0.4) {
      return "👏 Clap";
    }

    // Pray: Palms pressed flat together pointing up
    const palmsPressed = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.4 && dist2D(h1MiddleTip, h2MiddleTip) < h1Palm * 0.4;
    const pointingUp = h1MiddleTip.y < h1Wrist.y && h2MiddleTip.y < h2Wrist.y;
    if (palmsPressed && pointingUp) {
      return "🤲 Pray";
    }

    // School: Clapping perpendicularly
    const perpendicularHands = Math.abs(h1Wrist.x - h1MiddleTip.x) > Math.abs(h1Wrist.y - h1MiddleTip.y) !==
                               Math.abs(h2Wrist.x - h2MiddleTip.x) > Math.abs(h2Wrist.y - h2MiddleTip.y);
    if (perpendicularHands && dist2D(h1Wrist, h2Wrist) < h1Palm * 0.8) {
      return "🏫 School";
    }

    // Work: Wrist tapping wrist
    const wristTouch = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.45;
    if (wristTouch && !isFlat(h1, h1Palm) && !isFlat(h2, h2Palm)) {
      return "💼 Work";
    }

    // Time: Tapping wrist with index
    const indexTappingOppositeWrist = dist2D(h1IndexTip, h2Wrist) < h2Palm * 0.4 && dist(h1IndexTip, h1[5]) > h1Palm * 0.7;
    if (indexTappingOppositeWrist) {
      return "⏰ Time";
    }

    // Love: Arms crossed over chest (hands close to opposite shoulders/wrists)
    const armsCrossed = dist2D(h1Wrist, h2[17]) < h1Palm * 0.6 && dist2D(h2Wrist, h1[17]) < h2Palm * 0.6;
    if (armsCrossed) {
      return "❤️ Love";
    }

    // Danger: Wrists crossed in front of chest forming X
    const wristsCrossed = dist2D(h1Wrist, h2Wrist) < h1Palm * 0.35 && h1MiddleTip.y < h1Wrist.y && h2MiddleTip.y < h2Wrist.y;
    if (wristsCrossed && !armsCrossed) {
      return "⚠️ Danger";
    }

    // If two hands present but no two-hand match, check dominant hand (h1)
  }

  // ── SINGLE-HAND ANALYSIS ──
  const landmarks = multiHandLandmarks[0];
  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const indexMCP = landmarks[5];
  const indexTip = landmarks[8];
  const middleMCP = landmarks[9];
  const middleTip = landmarks[12];
  const ringMCP = landmarks[13];
  const ringTip = landmarks[16];
  const pinkyMCP = landmarks[17];
  const pinkyTip = landmarks[20];

  const palmSize = dist(wrist, middleMCP);
  if (palmSize < 0.01) return null;

  // Finger Curl Checks (Highly robust tip-to-base distances)
  const indexExt = dist(indexTip, indexMCP) > palmSize * 0.75;
  const indexCurl = dist(indexTip, indexMCP) < palmSize * 0.4;
  const indexMid = !indexExt && !indexCurl;

  const middleExt = dist(middleTip, middleMCP) > palmSize * 0.75;
  const middleCurl = dist(middleTip, middleMCP) < palmSize * 0.4;
  const middleMid = !middleExt && !middleCurl;

  const ringExt = dist(ringTip, ringMCP) > palmSize * 0.75;
  const ringCurl = dist(ringTip, ringMCP) < palmSize * 0.4;
  const ringMid = !ringExt && !ringCurl;

  const pinkyExt = dist(pinkyTip, pinkyMCP) > palmSize * 0.75;
  const pinkyCurl = dist(pinkyTip, pinkyMCP) < palmSize * 0.4;
  const pinkyMid = !pinkyExt && !pinkyCurl;

  // Distances between fingertips
  const thumbIndexDist = dist(thumbTip, indexTip);
  const thumbMiddleDist = dist(thumbTip, middleTip);
  const thumbRingDist = dist(thumbTip, ringTip);
  const thumbPinkyDist = dist(thumbTip, pinkyTip);
  const indexMiddleDist = dist(indexTip, middleTip);

  // Thumb state
  const thumbExtended = dist(thumbTip, indexMCP) > palmSize * 0.65;
  const thumbTucked = dist(thumbTip, indexMCP) < palmSize * 0.42 || dist(thumbTip, ringMCP) < palmSize * 0.45;
  const thumbSideExtend = thumbExtended && Math.abs(thumbTip.x - indexMCP.x) > palmSize * 0.35;
  const thumbUp = (landmarks[2].y - thumbTip.y) > palmSize * 0.3 && thumbExtended;
  const thumbDown = (thumbTip.y - wrist.y) > palmSize * 0.3 && thumbExtended;

  // Hand position relative to frame coordinates (landmarks have x, y in [0, 1])
  const handHigh = wrist.y < 0.35;
  const handLow = wrist.y > 0.6;
  const handCenter = wrist.y >= 0.35 && wrist.y <= 0.6;

  // Dynamic Waving Check from history
  let waveCount = 0;
  let verticalMove = 0;
  if (history && history.length >= 6) {
    let prevX = history[0].landmarks[0]?.[0]?.x || wrist.x;
    let prevY = history[0].landmarks[0]?.[0]?.y || wrist.y;
    let horizontalDeltaTotal = 0;
    let verticalDeltaTotal = 0;
    
    for (let idx = 1; idx < Math.min(history.length, 12); idx++) {
      const frameHands = history[idx].landmarks;
      if (frameHands && frameHands.length > 0) {
        const wLoc = frameHands[0][0];
        if (wLoc) {
          horizontalDeltaTotal += Math.abs(wLoc.x - prevX);
          verticalDeltaTotal += Math.abs(wLoc.y - prevY);
          prevX = wLoc.x;
          prevY = wLoc.y;
        }
      }
    }
    
    if (horizontalDeltaTotal > 0.15 && horizontalDeltaTotal > verticalDeltaTotal * 1.5) {
      waveCount = horizontalDeltaTotal;
    }
    if (verticalDeltaTotal > 0.15 && verticalDeltaTotal > horizontalDeltaTotal * 1.5) {
      verticalMove = verticalDeltaTotal;
    }
  }

  // W-shape configuration (Water)
  const isWShape = indexExt && middleExt && ringExt && pinkyCurl && thumbTucked;

  // ==========================================
  //  PRIORITY GESTURE DECISIONS
  // ==========================================

  if (mode === "gesture") {
    // ── GESTURE MODE: Daily Signs ──

    // 1. Goodbye (Wave side-to-side)
    if (waveCount > 0.15 && indexExt && middleExt && ringExt && pinkyExt) {
      return "👋 Goodbye";
    }

    // 2. Hello / Five / Stop
    if (indexExt && middleExt && ringExt && pinkyExt && thumbExtended) {
      // If fingers together -> Stop
      if (dist(indexTip, pinkyTip) < palmSize * 0.75) {
        return "🛑 Stop";
      }
      return "👋 Hello";
    }

    // 3. Thank You (Flat hand moving downwards from face level)
    if (indexExt && middleExt && ringExt && pinkyExt && handHigh && verticalMove > 0.08) {
      return "🙏 Thank You";
    }

    // 4. Please (Flat hand low down on chest)
    if (indexExt && middleExt && ringExt && pinkyExt && handLow) {
      return "🙌 Please";
    }

    // 5. Thumbs Up (Good / Yes) - other 4 fingers curled, thumb pointing up and not tucked
    const isThumbsUp = indexCurl && middleCurl && ringCurl && pinkyCurl && 
                       (thumbTip.y < indexMCP.y) && 
                       (thumbTip.y < landmarks[3].y) && 
                       !thumbTucked;
    if (isThumbsUp) {
      return "👍 Good / Yes";
    }

    // 6. Thumbs Down (Bad / No) - other 4 fingers curled, thumb pointing down and not tucked
    const isThumbsDown = indexCurl && middleCurl && ringCurl && pinkyCurl && 
                         (thumbTip.y > wrist.y || thumbTip.y > indexMCP.y) && 
                         (thumbTip.y > landmarks[3].y) && 
                         !thumbTucked;
    if (isThumbsDown) {
      return "👎 Bad / No";
    }

    // 7. OK Sign
    if (thumbIndexDist < palmSize * 0.22 && middleExt && ringExt && pinkyExt && !indexExt) {
      return "👌 OK";
    }

    // 8. I Love You (ILY) - STRICT: Thumb extended, index and pinky extended, middle and ring curled
    if (thumbExtended && indexExt && pinkyExt && middleCurl && ringCurl) {
      return "🤟 I Love You";
    }

    // 9. Rock On - STRICT: Index and pinky extended, middle and ring curled, thumb tucked in front
    if (indexExt && pinkyExt && middleCurl && ringCurl && thumbTucked) {
      return "🤘 Rock On";
    }

    // 10. Call Me / Phone
    if (thumbExtended && pinkyExt && indexCurl && middleCurl && ringCurl) {
      return "🤙 Call Me";
    }

    // 11. Water (W-shape)
    if (isWShape) {
      return "💧 Water";
    }

    // 12. Drink (C-shape hand tilting)
    if (thumbExtended && indexMid && middleMid && ringMid && pinkyMid && 
        thumbIndexDist > palmSize * 0.35 && thumbIndexDist < palmSize * 0.75) {
      return "🥤 Drink";
    }

    // 13. Eat / Food (Bunched tips)
    const bunched = thumbIndexDist < palmSize * 0.32 && thumbMiddleDist < palmSize * 0.32 && thumbRingDist < palmSize * 0.35;
    if (bunched && !indexExt && !middleExt) {
      return "🍽️ Eat / Food";
    }

    // 14. What? (Bunched tips pointing down)
    if (bunched && wrist.y < indexTip.y) {
      return "❓ What?";
    }

    // 15. Peace vs. Two
    if (indexExt && middleExt && ringCurl && pinkyCurl && !thumbExtended) {
      if (indexMiddleDist > palmSize * 0.35) {
        return "✌️ Peace";
      } else {
        return "✌️ Two";
      }
    }

    // 16. Fingers Crossed
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexMiddleDist < palmSize * 0.12) {
      return "🤞 Fingers Crossed";
    }

    // 17. Money (Rubbing index/thumb)
    if (thumbIndexDist < palmSize * 0.25 && indexExt && middleCurl && ringCurl && pinkyCurl) {
      return "💰 Money";
    }

    // 18. L-Shape
    if (indexExt && thumbSideExtend && middleCurl && ringCurl && pinkyCurl) {
      return "🅻 L-Shape";
    }

    // 19. Finger Gun
    if (indexExt && thumbUp && middleCurl && ringCurl && pinkyCurl) {
      return "👉 Finger Gun";
    }

    // 20. Little / Small (Pinch with tiny gap)
    if (thumbIndexDist < palmSize * 0.35 && thumbIndexDist > palmSize * 0.08 && indexExt && middleCurl && ringCurl && pinkyCurl) {
      return "👌 Little / Small";
    }

    // 21. Wait
    if (indexExt && middleCurl && ringCurl && pinkyCurl && thumbTucked) {
      return "⏳ Wait";
    }

    // 22. One / Point
    if (indexExt && middleCurl && ringCurl && pinkyCurl && !thumbExtended) {
      return "☝️ One / Point";
    }

    // 23. Three
    if (thumbExtended && indexExt && middleExt && ringCurl && pinkyCurl) {
      return "Number 3";
    }

    // 24. Four
    if (indexExt && middleExt && ringExt && pinkyExt && !thumbExtended) {
      return "Number 4";
    }

    // 25. Fist / Zero
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && !thumbExtended) {
      return "✊ Fist / Zero";
    }

    // 26. Positional: You (Pointing at camera)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && indexTip.z !== undefined && indexTip.z < -0.15) {
      return "👉 You";
    }

    // 27. Positional: Me / I (Pointing at chest)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && indexTip.z !== undefined && indexTip.z > 0.05) {
      return "👈 Me / I";
    }

    // 28. Left / Right
    if (indexExt && middleCurl && ringCurl && pinkyCurl) {
      const pointingLeft = indexTip.x < wrist.x - palmSize * 0.5;
      const pointingRight = indexTip.x > wrist.x + palmSize * 0.5;
      if (pointingLeft) return "👈 Left";
      if (pointingRight) return "👉 Right";
    }

    // 29. Up / Down
    if (indexExt && middleCurl && ringCurl && pinkyCurl) {
      if (indexTip.y < wrist.y - palmSize * 0.8) return "👆 Up";
      if (indexTip.y > wrist.y + palmSize * 0.2) return "👇 Down";
    }

    // 30. Father (Forehead touch)
    if (indexExt && middleExt && ringExt && pinkyExt && thumbExtended && wrist.y < 0.22) {
      return "👨 Father";
    }

    // 31. Mother (Chin touch)
    if (indexExt && middleExt && ringExt && pinkyExt && thumbExtended && wrist.y > 0.35 && wrist.y < 0.45 && indexTip.y > 0.38) {
      return "👩 Mother";
    }

    // 32. Think (Temple touch)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && wrist.y < 0.26) {
      return "💭 Think";
    }

    // 33. Understand (Flick up)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && wrist.y < 0.3) {
      return "💡 Understand";
    }

    // 34. Hot (Wave mouth)
    if (wrist.y > 0.25 && wrist.y < 0.4 && waveCount > 0.08) {
      return "🔥 Hot";
    }

    // 35. Cold (Shaking fists)
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && waveCount > 0.06 && handLow) {
      return "❄️ Cold";
    }

    // 36. Hungry (Slide down throat)
    if (handLow && verticalMove > 0.05) {
      return "🤤 Hungry";
    }

    // 37. Thirsty (Trace throat)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && verticalMove > 0.05 && handLow) {
      return "👅 Thirsty";
    }

    // 38. Don't / No
    if (indexExt && middleCurl && ringCurl && pinkyCurl && waveCount > 0.08 && handCenter) {
      return "🙅 Don't / No";
    }

    // 39. Numbers 0-9 Fallback
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && !thumbExtended) return "Number 0";
    if (indexExt && middleCurl && ringCurl && pinkyCurl && !thumbExtended) return "Number 1";
    if (indexExt && middleExt && ringCurl && pinkyCurl && !thumbExtended) return "Number 2";
    if (thumbExtended && indexExt && middleExt && ringCurl && pinkyCurl) return "Number 3";
    if (indexExt && middleExt && ringExt && pinkyExt && !thumbExtended) return "Number 4";
    if (indexExt && middleExt && ringExt && pinkyExt && thumbExtended) return "Number 5";
    // 6-9: Thumb touching specific finger tips
    if (thumbPinkyDist < palmSize * 0.2 && indexExt && middleExt && ringExt) return "Number 6";
    if (thumbRingDist < palmSize * 0.2 && indexExt && middleExt && pinkyExt) return "Number 7";
    if (thumbMiddleDist < palmSize * 0.2 && indexExt && ringExt && pinkyExt) return "Number 8";
    if (thumbIndexDist < palmSize * 0.2 && middleExt && ringExt && pinkyExt) return "Number 9";

    // 40. Sun (Circle shape high up)
    if (thumbIndexDist < palmSize * 0.35 && middleExt && ringExt && pinkyExt && handHigh) {
      return "☀️ Sun";
    }

    // 41. Moon (C shape near eye)
    if (thumbExtended && indexMid && middleMid && ringMid && pinkyMid && wrist.y < 0.3) {
      return "🌙 Moon";
    }

  } // end gesture mode

  if (mode === "spelling") {
    // ── SPELLING MODE: A-Z Letters ──

    // A: Fist with thumb on side
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && thumbExtended && thumbTip.y < indexMCP.y) {
      return "A";
    }
    // B: Flat hand, thumb tucked across palm
    if (indexExt && middleExt && ringExt && pinkyExt && thumbTucked) {
      return "B";
    }
    // C: Curved C shape
    if (indexMid && middleMid && ringMid && pinkyMid && thumbExtended && thumbIndexDist > palmSize * 0.35 && thumbIndexDist < palmSize * 0.7) {
      return "C";
    }
    // D: Index extended up, others meet thumb
    if (indexExt && middleCurl && ringCurl && pinkyCurl && thumbMiddleDist < palmSize * 0.35) {
      return "D";
    }
    // E: Fingers curled tight, thumb folded horizontally across them
    if (dist(indexTip, indexMCP) < palmSize * 0.3 && dist(middleTip, middleMCP) < palmSize * 0.3 &&
        dist(ringTip, ringMCP) < palmSize * 0.3 && dist(pinkyTip, pinkyMCP) < palmSize * 0.3 && thumbTucked) {
      return "E";
    }
    // F: Index + thumb touch, middle/ring/pinky extended
    if (thumbIndexDist < palmSize * 0.25 && middleExt && ringExt && pinkyExt && !indexExt) {
      return "F";
    }
    // G: Index and thumb extended sideways (index above thumb)
    if (indexExt && thumbExtended && middleCurl && ringCurl && pinkyCurl && Math.abs(indexTip.y - thumbTip.y) < palmSize * 0.4) {
      return "G";
    }
    // H: Index and middle extended sideways, touching
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexMiddleDist < palmSize * 0.25 && Math.abs(indexTip.x - wrist.x) > palmSize * 0.5) {
      return "H";
    }
    // I: Pinky extended up, others curled
    if (pinkyExt && indexCurl && middleCurl && ringCurl && thumbTucked) {
      return "I";
    }
    // J: Same as I, or moving I (static fallback to I/J shape)
    if (pinkyExt && indexCurl && middleCurl && ringCurl && waveCount > 0.04) {
      return "J";
    }
    // K: Index/middle extended up (V), thumb touching index PIP
    if (indexExt && middleExt && ringCurl && pinkyCurl && thumbExtended && thumbTip.y < indexMCP.y && thumbTip.y > indexTip.y) {
      return "K";
    }
    // L: Index up, thumb out (L)
    if (indexExt && thumbSideExtend && middleCurl && ringCurl && pinkyCurl) {
      return "L";
    }
    // M: Fist with thumb under index/middle/ring (not fully detectable cleanly so we estimate)
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && thumbTucked && thumbTip.x > middleMCP.x) {
      return "M";
    }
    // N: Fist with thumb under index/middle
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && thumbTucked && thumbTip.x < middleMCP.x) {
      return "N";
    }
    // O: Fingers curve to touch thumb forming circle
    if (thumbIndexDist < palmSize * 0.3 && thumbMiddleDist < palmSize * 0.3 && thumbRingDist < 0.3 && indexMid && middleMid) {
      return "O";
    }
    // P: K shape pointing down
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexTip.y > wrist.y) {
      return "P";
    }
    // Q: G shape pointing down
    if (indexExt && thumbExtended && indexTip.y > wrist.y && thumbTip.y > wrist.y) {
      return "Q";
    }
    // R: Index and middle up and crossed
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexTip.x > middleTip.x) {
      return "R";
    }
    // S: Fist with thumb across fingers
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && thumbTucked && thumbTip.y > indexMCP.y) {
      return "S";
    }
    // T: Fist with thumb between index and middle
    if (indexCurl && middleCurl && ringCurl && pinkyCurl && thumbTucked && thumbTip.x > indexMCP.x && thumbTip.x < middleMCP.x) {
      return "T";
    }
    // U: Index and middle up, touching
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexMiddleDist < palmSize * 0.2) {
      return "U";
    }
    // V: Index and middle up, spread (Peace)
    if (indexExt && middleExt && ringCurl && pinkyCurl && indexMiddleDist >= palmSize * 0.2) {
      return "V";
    }
    // W: Index, middle, ring up, pinky curled, thumb touching pinky
    if (indexExt && middleExt && ringExt && pinkyCurl && thumbPinkyDist < palmSize * 0.3) {
      return "W";
    }
    // X: Index finger hooked
    if (indexMid && middleCurl && ringCurl && pinkyCurl && thumbTucked) {
      return "X";
    }
    // Y: Thumb and pinky extended, others curled (Call Me shape)
    if (thumbExtended && pinkyExt && indexCurl && middleCurl && ringCurl) {
      return "Y";
    }
    // Z: Index up pointing forward (similar to D or 1, can be dynamic trace)
    if (indexExt && middleCurl && ringCurl && pinkyCurl && waveCount > 0.05) {
      return "Z";
    }

    // Fallback to static letter shapes for standard layouts
    if (indexExt && middleExt && ringExt && pinkyExt && thumbTucked) return "B";
    if (pinkyExt && indexCurl && middleCurl && ringCurl) return "I";
    if (indexExt && thumbSideExtend && middleCurl && ringCurl && pinkyCurl) return "L";
  } // end spelling mode

  console.log('detectGesture: NO MATCH', {
    mode,
    thumbExtended, thumbTucked, thumbSideExtend, thumbUp, thumbDown,
    indexExt, indexCurl, indexMid,
    middleExt, middleCurl, middleMid,
    ringExt, ringCurl, ringMid,
    pinkyExt, pinkyCurl, pinkyMid,
    palmSize: palmSize.toFixed(4),
    thumbIndexDist: thumbIndexDist.toFixed(4),
    handHigh, handLow, handCenter,
    waveCount: waveCount.toFixed(4),
    verticalMove: verticalMove.toFixed(4),
    wristY: wrist.y.toFixed(4),
  });
  return null;
}

// Programmatic virtual hand landmarks generator for text-to-sign visualizer
export function generateVirtualHand(key: string): Landmark[] {
  const landmarks: Landmark[] = [];
  
  // Base wrist
  landmarks.push({ x: 0.5, y: 0.85, z: 0 });

  // Base MCPs
  const thumbCMC = { x: 0.42, y: 0.74, z: -0.02 };
  const thumbMCP = { x: 0.34, y: 0.65, z: -0.04 };
  const indexMCP = { x: 0.42, y: 0.5, z: -0.02 };
  const middleMCP = { x: 0.5, y: 0.48, z: 0 };
  const ringMCP = { x: 0.58, y: 0.5, z: -0.02 };
  const pinkyMCP = { x: 0.66, y: 0.53, z: -0.04 };

  landmarks.push(thumbCMC);
  landmarks.push(thumbMCP);

  // Parse finger curl instructions based on gesture/letter
  let fThumb = "tucked"; // "extended", "tucked", "up", "down", "side"
  let fIndex = "curled"; // "extended", "curled", "mid"
  let fMiddle = "curled";
  let fRing = "curled";
  let fPinky = "curled";

  const upperKey = key.toUpperCase();

  // Map letters A-Z to finger configurations
  if (upperKey === "A") { fThumb = "side"; }
  else if (upperKey === "B") { fIndex = "extended"; fMiddle = "extended"; fRing = "extended"; fPinky = "extended"; }
  else if (upperKey === "C") { fThumb = "side"; fIndex = "mid"; fMiddle = "mid"; fRing = "mid"; fPinky = "mid"; }
  else if (upperKey === "D") { fIndex = "extended"; }
  else if (upperKey === "E") { fIndex = "curled"; fMiddle = "curled"; fRing = "curled"; fPinky = "curled"; fThumb = "tucked"; }
  else if (upperKey === "F") { fMiddle = "extended"; fRing = "extended"; fPinky = "extended"; fIndex = "curled"; fThumb = "tucked"; }
  else if (upperKey === "G") { fIndex = "extended"; fThumb = "side"; }
  else if (upperKey === "H") { fIndex = "extended"; fMiddle = "extended"; }
  else if (upperKey === "I" || upperKey === "J") { fPinky = "extended"; }
  else if (upperKey === "K") { fIndex = "extended"; fMiddle = "extended"; fThumb = "up"; }
  else if (upperKey === "L") { fIndex = "extended"; fThumb = "side"; }
  else if (upperKey === "O") { fIndex = "mid"; fMiddle = "mid"; fRing = "mid"; fPinky = "mid"; fThumb = "tucked"; }
  else if (upperKey === "P" || upperKey === "Q") { fIndex = "extended"; fMiddle = "extended"; fThumb = "side"; }
  else if (upperKey === "R") { fIndex = "extended"; fMiddle = "extended"; } // crossed simulated
  else if (upperKey === "U") { fIndex = "extended"; fMiddle = "extended"; }
  else if (upperKey === "V") { fIndex = "extended"; fMiddle = "extended"; }
  else if (upperKey === "W") { fIndex = "extended"; fMiddle = "extended"; fRing = "extended"; }
  else if (upperKey === "X") { fIndex = "mid"; }
  else if (upperKey === "Y") { fThumb = "side"; fPinky = "extended"; }
  else if (upperKey === "Z" || upperKey === "1" || upperKey === "NUMBER 1" || upperKey === "☝️ ONE / POINT") { fIndex = "extended"; }
  
  // Map common gestures
  else if (upperKey.length > 1 && (upperKey.includes("GOOD") || upperKey.includes("YES") || upperKey.includes("LIKE") || upperKey.includes("HELP"))) {
    fThumb = "up";
  }
  else if (upperKey.length > 1 && (upperKey.includes("BAD") || upperKey.includes("NO") || upperKey.includes("DISLIKE"))) {
    fThumb = "down";
  }
  else if (upperKey.length > 1 && (upperKey.includes("HELLO") || upperKey.includes("FIVE") || upperKey.includes("STOP") || upperKey.includes("PLEASE") || upperKey.includes("THANK"))) {
    fIndex = "extended"; fMiddle = "extended"; fRing = "extended"; fPinky = "extended"; fThumb = "side";
  }
  else if (upperKey.length > 1 && upperKey.includes("OK")) {
    fMiddle = "extended"; fRing = "extended"; fPinky = "extended"; fIndex = "curled"; fThumb = "tucked";
  }
  else if (upperKey.length > 1 && upperKey.includes("LOVE")) {
    fThumb = "side"; fIndex = "extended"; fPinky = "extended";
  }
  else if (upperKey.length > 1 && upperKey.includes("ROCK")) {
    fIndex = "extended"; fPinky = "extended";
  }
  else if (upperKey.length > 1 && (upperKey.includes("CALL") || upperKey.includes("PHONE") || upperKey.includes("SHAKA"))) {
    fThumb = "side"; fPinky = "extended";
  }
  else if (upperKey.length > 1 && upperKey.includes("WATER")) {
    fIndex = "extended"; fMiddle = "extended"; fRing = "extended";
  }
  else if (upperKey.length > 1 && (upperKey.includes("PEACE") || upperKey.includes("TWO") || upperKey === "2")) {
    fIndex = "extended"; fMiddle = "extended";
  }
  else if (upperKey.length > 1 && (upperKey.includes("THREE") || upperKey === "3")) {
    fIndex = "extended"; fMiddle = "extended"; fThumb = "side";
  }
  else if (upperKey.length > 1 && (upperKey.includes("FOUR") || upperKey === "4")) {
    fIndex = "extended"; fMiddle = "extended"; fRing = "extended"; fPinky = "extended";
  }
  else if (upperKey.length > 1 && upperKey.includes("DRINK")) {
    fThumb = "side"; fIndex = "mid"; fMiddle = "mid"; fRing = "mid"; fPinky = "mid";
  }
  else if (upperKey.length > 1 && (upperKey.includes("EAT") || upperKey.includes("FOOD") || upperKey.includes("WHAT"))) {
    fThumb = "tucked"; fIndex = "mid"; fMiddle = "mid"; fRing = "mid"; fPinky = "mid";
  }

  // Thumb IP and Tip
  if (fThumb === "side") {
    landmarks.push({ x: 0.26, y: 0.58, z: -0.05 });
    landmarks.push({ x: 0.18, y: 0.54, z: -0.06 });
  } else if (fThumb === "up") {
    landmarks.push({ x: 0.32, y: 0.52, z: -0.05 });
    landmarks.push({ x: 0.31, y: 0.42, z: -0.06 });
  } else if (fThumb === "down") {
    landmarks.push({ x: 0.36, y: 0.75, z: -0.04 });
    landmarks.push({ x: 0.38, y: 0.85, z: -0.05 });
  } else {
    // Tucked across palm
    landmarks.push({ x: 0.41, y: 0.62, z: -0.03 });
    landmarks.push({ x: 0.48, y: 0.6, z: -0.04 });
  }

  landmarks.push(indexMCP);
  // Index
  if (fIndex === "extended") {
    landmarks.push({ x: 0.42, y: 0.38, z: -0.04 });
    landmarks.push({ x: 0.42, y: 0.28, z: -0.06 });
    landmarks.push({ x: 0.42, y: 0.18, z: -0.08 });
  } else if (fIndex === "mid") {
    landmarks.push({ x: 0.4, y: 0.42, z: -0.04 });
    landmarks.push({ x: 0.35, y: 0.46, z: -0.06 });
    landmarks.push({ x: 0.38, y: 0.5, z: -0.07 });
  } else {
    // Curled
    landmarks.push({ x: 0.42, y: 0.58, z: -0.03 });
    landmarks.push({ x: 0.48, y: 0.62, z: -0.04 });
    landmarks.push({ x: 0.46, y: 0.56, z: -0.05 });
  }

  landmarks.push(middleMCP);
  // Middle
  if (fMiddle === "extended") {
    landmarks.push({ x: 0.5, y: 0.35, z: 0 });
    landmarks.push({ x: 0.5, y: 0.25, z: -0.02 });
    landmarks.push({ x: 0.5, y: 0.15, z: -0.04 });
  } else if (fMiddle === "mid") {
    landmarks.push({ x: 0.5, y: 0.4, z: -0.02 });
    landmarks.push({ x: 0.5, y: 0.45, z: -0.04 });
    landmarks.push({ x: 0.5, y: 0.48, z: -0.05 });
  } else {
    // Curled
    landmarks.push({ x: 0.5, y: 0.56, z: -0.02 });
    landmarks.push({ x: 0.5, y: 0.61, z: -0.03 });
    landmarks.push({ x: 0.49, y: 0.55, z: -0.04 });
  }

  landmarks.push(ringMCP);
  // Ring
  if (fRing === "extended") {
    landmarks.push({ x: 0.58, y: 0.38, z: -0.02 });
    landmarks.push({ x: 0.58, y: 0.28, z: -0.04 });
    landmarks.push({ x: 0.58, y: 0.18, z: -0.06 });
  } else if (fRing === "mid") {
    landmarks.push({ x: 0.58, y: 0.42, z: -0.03 });
    landmarks.push({ x: 0.62, y: 0.46, z: -0.04 });
    landmarks.push({ x: 0.6, y: 0.5, z: -0.05 });
  } else {
    // Curled
    landmarks.push({ x: 0.58, y: 0.58, z: -0.03 });
    landmarks.push({ x: 0.54, y: 0.62, z: -0.04 });
    landmarks.push({ x: 0.51, y: 0.56, z: -0.05 });
  }

  landmarks.push(pinkyMCP);
  // Pinky
  if (fPinky === "extended") {
    landmarks.push({ x: 0.66, y: 0.42, z: -0.04 });
    landmarks.push({ x: 0.66, y: 0.34, z: -0.06 });
    landmarks.push({ x: 0.66, y: 0.26, z: -0.08 });
  } else if (fPinky === "mid") {
    landmarks.push({ x: 0.66, y: 0.46, z: -0.05 });
    landmarks.push({ x: 0.7, y: 0.5, z: -0.06 });
    landmarks.push({ x: 0.68, y: 0.54, z: -0.07 });
  } else {
    // Curled
    landmarks.push({ x: 0.66, y: 0.6, z: -0.04 });
    landmarks.push({ x: 0.6, y: 0.63, z: -0.05 });
    landmarks.push({ x: 0.56, y: 0.58, z: -0.06 });
  }

  // Adjust coordinates slightly for crossed fingers (R) or letters
  if (upperKey === "R") {
    // Cross index over middle
    landmarks[8].x = 0.48; // index tip crossed right
    landmarks[12].x = 0.44; // middle tip crossed left
  }

  return landmarks;
}
