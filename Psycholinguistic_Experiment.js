/************************************ 
 * Psycholinguistic_Experiment *
 ************************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.5.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'Psycholinguistic_Experiment';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
    'condition_group': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: false,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});

// Replace PsychoJS's refresh-heavy resize listener with a safe renderer-only handler.
installSafePsychoJSResizeHandler();

// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(mic_testRoutineBegin());
flowScheduler.add(mic_testRoutineEachFrame());
flowScheduler.add(mic_testRoutineEnd());
flowScheduler.add(prodrop_instructionsRoutineBegin());
flowScheduler.add(prodrop_instructionsRoutineEachFrame());
flowScheduler.add(prodrop_instructionsRoutineEnd());
const prodrop_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(prodrop_trialsLoopBegin(prodrop_trialsLoopScheduler));
flowScheduler.add(prodrop_trialsLoopScheduler);
flowScheduler.add(prodrop_trialsLoopEnd);


flowScheduler.add(cs_instructionsRoutineBegin());
flowScheduler.add(cs_instructionsRoutineEachFrame());
flowScheduler.add(cs_instructionsRoutineEnd());
flowScheduler.add(cs_order_setupRoutineBegin());
flowScheduler.add(cs_order_setupRoutineEachFrame());
flowScheduler.add(cs_order_setupRoutineEnd());
const cs_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(cs_trialsLoopBegin(cs_trialsLoopScheduler));
flowScheduler.add(cs_trialsLoopScheduler);
flowScheduler.add(cs_trialsLoopEnd);


flowScheduler.add(readaloud_instructionsRoutineBegin());
flowScheduler.add(readaloud_instructionsRoutineEachFrame());
flowScheduler.add(readaloud_instructionsRoutineEnd());
const readaloud_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(readaloud_trialsLoopBegin(readaloud_trialsLoopScheduler));
flowScheduler.add(readaloud_trialsLoopScheduler);
flowScheduler.add(readaloud_trialsLoopEnd);


flowScheduler.add(thank_youRoutineBegin());
flowScheduler.add(thank_youRoutineEachFrame());
flowScheduler.add(thank_youRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'prodrop_conditions.xlsx', 'path': 'prodrop_conditions.xlsx'},
    {'name': 'stimuli/pro_drop/1.jpeg', 'path': 'stimuli/pro_drop/1.jpeg'},
    {'name': 'stimuli/pro_drop/2.jpeg', 'path': 'stimuli/pro_drop/2.jpeg'},
    {'name': 'stimuli/pro_drop/3.jpeg', 'path': 'stimuli/pro_drop/3.jpeg'},
    {'name': 'stimuli/pro_drop/4.jpeg', 'path': 'stimuli/pro_drop/4.jpeg'},
    {'name': 'stimuli/pro_drop/5.jpeg', 'path': 'stimuli/pro_drop/5.jpeg'},
    {'name': 'stimuli/pro_drop/6.jpeg', 'path': 'stimuli/pro_drop/6.jpeg'},
    {'name': 'stimuli/pro_drop/7.jpeg', 'path': 'stimuli/pro_drop/7.jpeg'},
    {'name': 'stimuli/pro_drop/8.jpeg', 'path': 'stimuli/pro_drop/8.jpeg'},
    {'name': 'stimuli/pro_drop/9.jpeg', 'path': 'stimuli/pro_drop/9.jpeg'},
    {'name': 'stimuli/pro_drop/10.jpeg', 'path': 'stimuli/pro_drop/10.jpeg'},
    {'name': 'cs_conditions.xlsx', 'path': 'cs_conditions.xlsx'},
    {'name': 'readaloud_conditions.xlsx', 'path': 'readaloud_conditions.xlsx'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'stimuli/pro_drop/1.jpeg', 'path': 'stimuli/pro_drop/1.jpeg'},
    {'name': 'stimuli/pro_drop/2.jpeg', 'path': 'stimuli/pro_drop/2.jpeg'},
    {'name': 'stimuli/pro_drop/3.jpeg', 'path': 'stimuli/pro_drop/3.jpeg'},
    {'name': 'stimuli/pro_drop/4.jpeg', 'path': 'stimuli/pro_drop/4.jpeg'},
    {'name': 'stimuli/pro_drop/5.jpeg', 'path': 'stimuli/pro_drop/5.jpeg'},
    {'name': 'stimuli/pro_drop/6.jpeg', 'path': 'stimuli/pro_drop/6.jpeg'},
    {'name': 'stimuli/pro_drop/7.jpeg', 'path': 'stimuli/pro_drop/7.jpeg'},
    {'name': 'stimuli/pro_drop/8.jpeg', 'path': 'stimuli/pro_drop/8.jpeg'},
    {'name': 'stimuli/pro_drop/9.jpeg', 'path': 'stimuli/pro_drop/9.jpeg'},
    {'name': 'stimuli/pro_drop/10.jpeg', 'path': 'stimuli/pro_drop/10.jpeg'},
    {'name': 'cs_conditions.xlsx', 'path': 'cs_conditions.xlsx'},
    {'name': 'prodrop_conditions.xlsx', 'path': 'prodrop_conditions.xlsx'},
    {'name': 'readaloud_conditions.xlsx', 'path': 'readaloud_conditions.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcomeText;
var welcomeKey;
var mic_testClock;
var micTestText;
var mic_test_recording;
var micTestTimer;
var prodrop_instructionsClock;
var prodropInstructionText;
var prodropInstructionKey;
var prodrop_trialClock;
var prodropImage;
var prodropQuestion;
var prodropRecording;
var prodropTimer;
var cs_instructionsClock;
var csInstructionText;
var csInstructionKey;
var cs_order_setupClock;
var group;
var order_map;
var csOrder;
var audioUploads;
var pendingAudioUploads;
var audioUploadErrors;
var audioUploadCompleted;
var uploadSessionID;
var csRecordingIndex;
var readaloudRecordingIndex;
var cs_trialClock;
var csQuestion;
var csRecording;
var csAnswerKey;
var csTimer;
var readaloud_instructionsClock;
var readaloudInstructionText;
var readaloudInstructionKey;
var readaloud_trialClock;
var readaloudText;
var readaloudRecording;
var readaloudKey;
var readaloudTimer;
var thank_youClock;
var thankyouText;
var thankyouKey;
var globalClock;
var routineTimer;

function formatTimer(seconds, roundUp = false) {
  const safeSeconds = Math.max(0, roundUp ? Math.ceil(seconds) : Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

// Calculate timer placement in PsychoJS height units.
// This helper is called only when a timed routine begins, never every frame.
function getResponsiveTimerPosition() {
  const size = psychoJS.window && psychoJS.window.size;
  const width = size && Number(size[0]);
  const height = size && Number(size[1]);
  const validSize = Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0;
  const minDimension = validSize ? Math.min(width, height) : 1;
  // In PsychoJS "height" units, 1 unit is based on the smaller screen dimension.
  const halfScreenWidth = validSize ? width / (2 * minDimension) : 0.8;
  const timerHalfWidthAndMargin = 0.15;
  const x = Math.max(0.10, Math.min(0.78, halfScreenWidth - timerHalfWidthAndMargin));
  return [x, 0.45];
}

// Safe PsychoJS resize handling:
// Resize and recenter the renderer, but do NOT call PsychoJS _fullRefresh().
// In PsychoJS 2026.2.5, _fullRefresh() rebuilds every visible TextStim and can
// trigger TextMetrics2 / OffscreenCanvas errors in some browser viewports.
function installSafePsychoJSResizeHandler() {
  const pjsWindow = psychoJS.window;
  if (!pjsWindow || !pjsWindow._renderer || !pjsWindow._rootContainer ||
      typeof pjsWindow._resizeCallback !== "function" ||
      pjsWindow._safeResizeHandlerInstalled) {
    return;
  }

  const originalResizeCallback = pjsWindow._resizeCallback;
  window.removeEventListener("resize", originalResizeCallback);
  window.removeEventListener("orientationchange", originalResizeCallback);

  const initialMinSize = Math.max(
    1,
    Math.min(Number(pjsWindow.size[0]) || 1, Number(pjsWindow.size[1]) || 1)
  );
  let resizeScheduled = false;

  const safeResizeCallback = () => {
    if (resizeScheduled) return;
    resizeScheduled = true;

    window.requestAnimationFrame(() => {
      resizeScheduled = false;

      const width = Number(window.innerWidth);
      const height = Number(window.innerHeight);
      if (!Number.isFinite(width) || !Number.isFinite(height) ||
          width <= 0 || height <= 0) {
        return;
      }

      const minSize = Math.min(width, height);
      const scale = minSize / initialMinSize;

      // Update PsychoJS's logical viewport and the PIXI renderer.
      pjsWindow._size[0] = width;
      pjsWindow._size[1] = height;
      pjsWindow._renderer.view.style.width = `${width}px`;
      pjsWindow._renderer.view.style.height = `${height}px`;
      pjsWindow._renderer.view.style.left = "0px";
      pjsWindow._renderer.view.style.top = "0px";
      pjsWindow._renderer.resize(width, height);

      // Recenter the root container without forcing TextStim.refresh().
      pjsWindow._rootContainer.position.x = width / 2;
      pjsWindow._rootContainer.position.y = height / 2;
      pjsWindow._rootContainer.scale.y = -1;
      pjsWindow._backgroundSprite.width = width;
      pjsWindow._backgroundSprite.height = height;

      // All experiment stimuli use height-based units, so scale them uniformly
      // from the original viewport dimensions.
      pjsWindow._stimsContainer.scale.set(scale, scale);

      // Keep any visible timer within the resized viewport.
      const timerPosition = getResponsiveTimerPosition();
      [micTestTimer, prodropTimer, csTimer, readaloudTimer].forEach(timer => {
        if (timer && timer._autoDraw) timer.setPos(timerPosition);
      });
    });
  };

  pjsWindow._resizeCallback = safeResizeCallback;
  pjsWindow._safeResizeHandlerInstalled = true;
  window.addEventListener("resize", safeResizeCallback);
  window.addEventListener("orientationchange", safeResizeCallback);
  console.info("Installed safe PsychoJS renderer resize handler (without TextStim full refresh).");
}

const DATAPIPE_EXPERIMENT_ID = "yLKTGFk7c5nU";

function makeUploadID() {
  return Math.random().toString(36).substring(2, 12) + Date.now();
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function sendToDataPipe(endpoint, filename, data, maxAttempts = 3) {
  let lastError = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(`https://pipe.jspsych.org/api/${endpoint}/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "*/*"
        },
        body: JSON.stringify({
          experimentID: DATAPIPE_EXPERIMENT_ID,
          filename: filename,
          data: data
        })
      });

      if (response.ok) return;

      const responseText = await response.text();
      // A retry can reach DataPipe after the first request was accepted but its
      // response was interrupted. In that case the existing file is already saved.
      if (responseText.includes("FILE_EXISTS")) return;
      throw new Error(`DataPipe ${endpoint} upload failed (${response.status}): ${responseText}`);
    } catch (error) {
      lastError = error;
      console.error(`DataPipe ${endpoint} attempt ${attempt} failed for ${filename}:`, error);
      if (attempt < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 1200 * attempt));
      }
    }
  }
  throw lastError || new Error(`DataPipe ${endpoint} upload failed for ${filename}`);
}

function warnBeforeLeavingDuringUpload(event) {
  if (!uploadFinished || uploadError) {
    event.preventDefault();
    event.returnValue = "";
    return "";
  }
}

function installUploadExitWarning() {
  if (!uploadExitWarningInstalled) {
    window.addEventListener("beforeunload", warnBeforeLeavingDuringUpload);
    uploadExitWarningInstalled = true;
  }
}

function queueAudioUpload(filename, blob) {
  if (!blob || typeof blob.size !== "number" || blob.size <= 0) {
    const error = new Error(`Recording ${filename} is empty and cannot be uploaded.`);
    audioUploadErrors.push(error);
    console.error(error);
    return;
  }

  const participantID = String(expInfo["participant"]);
  const remoteFilename = `${participantID}/${uploadSessionID}_${filename}`;
  audioUploads.push({ filename: filename, size: blob.size });
  installUploadExitWarning();

  // Start this recording's upload now, rather than waiting until the final screen.
  const uploadTask = (async () => {
    const base64 = await blobToBase64(blob);
    if (!base64) throw new Error(`Could not encode recording ${filename}.`);
    await sendToDataPipe("base64", remoteFilename, base64);
    audioUploadCompleted += 1;
    console.log(`DataPipe audio uploaded: ${filename} (${audioUploadCompleted}/${audioUploads.length})`);
  })().catch(error => {
    audioUploadErrors.push(error);
    console.error(`Audio upload failed for ${filename}:`, error);
  });

  pendingAudioUploads.push(uploadTask);
}

async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  welcomeText = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcomeText',
    text: "Welcome to the Study!\n\nThank you for participating.\n\nThis study has three English\nspeaking and reading activities.\n\nYour responses will be recorded.\nPlease find a quiet place.\n\nFollow each task's instructions.\n\nPress SPACE to continue.",
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  welcomeKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "mic_test"
  mic_testClock = new util.Clock();
  micTestText = new visual.TextStim({
    win: psychoJS.window,
    name: 'micTestText',
    text: "Microphone Test\n\nSpeak for a few seconds so we\ncan check your microphone.\n\nThe test lasts 10 seconds.",
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  mic_test_recording = new sound.Microphone({
    win : psychoJS.window, 
    name:'mic_test_recording',
    loopback : true,
    policyWhenFull : 'ignore',
  });
  micTestTimer = new visual.TextStim({
    win: psychoJS.window,
    name: 'micTestTimer',
    text: '00:10',
    font: 'Arial',
    units: 'height',
    pos: [0.78, 0.45],
    height: 0.04,
    color: new util.Color('white'),
    depth: -10
  });
  // Initialize components for Routine "prodrop_instructions"
  prodrop_instructionsClock = new util.Clock();
  prodropInstructionText = new visual.TextStim({
    win: psychoJS.window,
    name: 'prodropInstructionText',
    text: "Task 1: Picture Description\n\nDescribe the picture in English.\nSpeak continuously and provide as\nmuch detail as possible.\n\nTime limit: 2 minutes.\n\nPress SPACE to begin.",
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  prodropInstructionKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "prodrop_trial"
  prodrop_trialClock = new util.Clock();
  prodropImage = new visual.ImageStim({
    win : psychoJS.window,
    name : 'prodropImage', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.05], 
    draggable: false,
    size : [1.0, 0.65],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  prodropQuestion = new visual.TextStim({
    win: psychoJS.window,
    name: 'prodropQuestion',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  prodropRecording = new sound.Microphone({
    win : psychoJS.window, 
    name:'prodropRecording',
    loopback : true,
    policyWhenFull : 'ignore',
  });
  prodropTimer = new visual.TextStim({
    win: psychoJS.window,
    name: 'prodropTimer',
    text: '02:00',
    font: 'Arial',
    units: 'height',
    pos: [0.78, 0.45],
    height: 0.04,
    color: new util.Color('white'),
    depth: -10
  });
  // Initialize components for Routine "cs_instructions"
  cs_instructionsClock = new util.Clock();
  csInstructionText = new visual.TextStim({
    win: psychoJS.window,
    name: 'csInstructionText',
    text: "Task 2: Speaking Questions\n\nAnswer all three questions. Respond\nnaturally and express your ideas.\nEach answer is recorded separately.\n\nPress SPACE to begin.",
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  csInstructionKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "cs_order_setup"
  cs_order_setupClock = new util.Clock();
  // Run 'Begin Experiment' code from csOrderCode
  group = Number.parseInt(expInfo["condition_group"]);
  order_map = {[1]: [0, 1, 2], [2]: [0, 2, 1], [3]: [1, 0, 2], [4]: [1, 2, 0], [5]: [2, 0, 1], [6]: [2, 1, 0]};
  csOrder = order_map[group];
  audioUploads = [];
  pendingAudioUploads = [];
  audioUploadErrors = [];
  audioUploadCompleted = 0;
  uploadSessionID = makeUploadID();
  csRecordingIndex = 0;
  readaloudRecordingIndex = 0;
  uploadFinished = false;
  uploadError = null;
  uploadStage = "Collecting recordings";
  uploadExitWarningInstalled = false;
  
  // Initialize components for Routine "cs_trial"
  cs_trialClock = new util.Clock();
  csQuestion = new visual.TextStim({
    win: psychoJS.window,
    name: 'csQuestion',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  csRecording = new sound.Microphone({
    win : psychoJS.window, 
    name:'csRecording',
    loopback : true,
    policyWhenFull : 'ignore',
  });
  csAnswerKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  csTimer = new visual.TextStim({
    win: psychoJS.window,
    name: 'csTimer',
    text: '00:00',
    font: 'Arial',
    units: 'height',
    pos: [0.78, 0.45],
    height: 0.04,
    color: new util.Color('white'),
    depth: -10
  });
  
  // Initialize components for Routine "readaloud_instructions"
  readaloud_instructionsClock = new util.Clock();
  readaloudInstructionText = new visual.TextStim({
    win: psychoJS.window,
    name: 'readaloudInstructionText',
    text: "Task 3: Read-Aloud\n\nRead both texts aloud, one after\nanother, at a natural pace.\nRead every word in order.\n\nYour reading will be recorded.\n\nPress SPACE to begin.",
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  readaloudInstructionKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "readaloud_trial"
  readaloud_trialClock = new util.Clock();
  readaloudText = new visual.TextStim({
    win: psychoJS.window,
    name: 'readaloudText',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.025,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  readaloudRecording = new sound.Microphone({
    win : psychoJS.window, 
    name:'readaloudRecording',
    loopback : true,
    policyWhenFull : 'ignore',
  });
  readaloudKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  readaloudTimer = new visual.TextStim({
    win: psychoJS.window,
    name: 'readaloudTimer',
    text: '00:00',
    font: 'Arial',
    units: 'height',
    pos: [0.78, 0.45],
    height: 0.04,
    color: new util.Color('white'),
    depth: -10
  });
  
  // Initialize components for Routine "thank_you"
  thank_youClock = new util.Clock();
  thankyouText = new visual.TextStim({
    win: psychoJS.window,
    name: 'thankyouText',
    text: 'Experiment completed.\n\nUploading your responses...\n\nPlease keep this page open until the upload is complete.',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  thankyouKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var _welcomeKey_allKeys;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    welcomeKey.keys = undefined;
    welcomeKey.rt = undefined;
    _welcomeKey_allKeys = [];
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(welcomeText);
    welcomeComponents.push(welcomeKey);
    
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcomeText* updates
    if (t >= 0.0 && welcomeText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcomeText.tStart = t;  // (not accounting for frame time here)
      welcomeText.frameNStart = frameN;  // exact frame index
      
      welcomeText.setAutoDraw(true);
    }
    
    
    // if welcomeText is active this frame...
    if (welcomeText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcomeKey* updates
    if (t >= 0.0 && welcomeKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcomeKey.tStart = t;  // (not accounting for frame time here)
      welcomeKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcomeKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcomeKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcomeKey.clearEvents(); });
    }
    
    // if welcomeKey is active this frame...
    if (welcomeKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcomeKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcomeKey_allKeys = _welcomeKey_allKeys.concat(theseKeys);
      if (_welcomeKey_allKeys.length > 0) {
        welcomeKey.keys = _welcomeKey_allKeys[_welcomeKey_allKeys.length - 1].name;  // just the last key pressed
        welcomeKey.rt = _welcomeKey_allKeys[_welcomeKey_allKeys.length - 1].rt;
        welcomeKey.duration = _welcomeKey_allKeys[_welcomeKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    for (const thisComponent of welcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    welcomeKey.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var mic_testMaxDurationReached;
var mic_testMaxDuration;
var mic_testComponents;
function mic_testRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'mic_test' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    mic_testClock.reset(routineTimer.getTime());
    micTestTimer.setPos(getResponsiveTimerPosition());
    micTestTimer.setText('00:10');
    micTestTimer.setAutoDraw(true);
    routineTimer.add(10.000000);
    mic_testMaxDurationReached = false;
    // update component parameters for each repeat
    mic_test_recording.setPolicyWhenFull('warn');
    psychoJS.experiment.addData('mic_test.started', globalClock.getTime());
    mic_testMaxDuration = null
    // keep track of which components have finished
    mic_testComponents = [];
    mic_testComponents.push(micTestText);
    mic_testComponents.push(mic_test_recording);
    
    for (const thisComponent of mic_testComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function mic_testRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'mic_test' ---
    // get current time
    t = mic_testClock.getTime();
    micTestTimer.setText(formatTimer(10 - t, true));
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *micTestText* updates
    if (t >= 0.0 && micTestText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      micTestText.tStart = t;  // (not accounting for frame time here)
      micTestText.frameNStart = frameN;  // exact frame index
      
      micTestText.setAutoDraw(true);
    }
    
    
    // if micTestText is active this frame...
    if (micTestText.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 10 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (micTestText.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      micTestText.tStop = t;  // not accounting for scr refresh
      micTestText.frameNStop = frameN;  // exact frame index
      // update status
      micTestText.status = PsychoJS.Status.FINISHED;
      micTestText.setAutoDraw(false);
    }
    
    if (t >= 0.0 && mic_test_recording.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mic_test_recording.tStart = t;  // (not accounting for frame time here)
      mic_test_recording.frameNStart = frameN;  // exact frame index
      
      await mic_test_recording.start();
    }
    frameRemains = 0.0 + 10 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (mic_test_recording.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      mic_test_recording.tStop = t;  // not accounting for scr refresh
      mic_test_recording.frameNStop = frameN;  // exact frame index
      mic_test_recording.pause();
      mic_test_recording.status = PsychoJS.Status.FINISHED;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of mic_testComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var thisFilename;
function mic_testRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'mic_test' ---
    for (const thisComponent of mic_testComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('mic_test.stopped', globalClock.getTime());
    micTestTimer.setAutoDraw(false);
    // stop the microphone (make the audio data ready for upload)
    await mic_test_recording.stop();
    // construct a filename for this recording
    thisFilename = 'recording_mic_test_recording_' + currentLoop.name + '_' + currentLoop.thisN
    // get the recording
    mic_test_recording.lastClip = await mic_test_recording.getRecording({
      tag: thisFilename + '_' + util.MonotonicClock.getDateStr(),
      flush: false
    });
    psychoJS.experiment.addData('mic_test_recording.clip', thisFilename);
    // start the asynchronous upload to the server
    if (routineForceEnded) {
        routineTimer.reset();} else if (mic_testMaxDurationReached) {
        mic_testClock.add(mic_testMaxDuration);
    } else {
        mic_testClock.add(10.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var prodrop_instructionsMaxDurationReached;
var _prodropInstructionKey_allKeys;
var prodrop_instructionsMaxDuration;
var prodrop_instructionsComponents;
function prodrop_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prodrop_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prodrop_instructionsClock.reset();
    routineTimer.reset();
    prodrop_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    prodropInstructionKey.keys = undefined;
    prodropInstructionKey.rt = undefined;
    _prodropInstructionKey_allKeys = [];
    psychoJS.experiment.addData('prodrop_instructions.started', globalClock.getTime());
    prodrop_instructionsMaxDuration = null
    // keep track of which components have finished
    prodrop_instructionsComponents = [];
    prodrop_instructionsComponents.push(prodropInstructionText);
    prodrop_instructionsComponents.push(prodropInstructionKey);
    
    for (const thisComponent of prodrop_instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function prodrop_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prodrop_instructions' ---
    // get current time
    t = prodrop_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *prodropInstructionText* updates
    if (t >= 0.0 && prodropInstructionText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prodropInstructionText.tStart = t;  // (not accounting for frame time here)
      prodropInstructionText.frameNStart = frameN;  // exact frame index
      
      prodropInstructionText.setAutoDraw(true);
    }
    
    
    // if prodropInstructionText is active this frame...
    if (prodropInstructionText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *prodropInstructionKey* updates
    if (t >= 0.0 && prodropInstructionKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prodropInstructionKey.tStart = t;  // (not accounting for frame time here)
      prodropInstructionKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { prodropInstructionKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { prodropInstructionKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { prodropInstructionKey.clearEvents(); });
    }
    
    // if prodropInstructionKey is active this frame...
    if (prodropInstructionKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = prodropInstructionKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _prodropInstructionKey_allKeys = _prodropInstructionKey_allKeys.concat(theseKeys);
      if (_prodropInstructionKey_allKeys.length > 0) {
        prodropInstructionKey.keys = _prodropInstructionKey_allKeys[_prodropInstructionKey_allKeys.length - 1].name;  // just the last key pressed
        prodropInstructionKey.rt = _prodropInstructionKey_allKeys[_prodropInstructionKey_allKeys.length - 1].rt;
        prodropInstructionKey.duration = _prodropInstructionKey_allKeys[_prodropInstructionKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of prodrop_instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function prodrop_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'prodrop_instructions' ---
    for (const thisComponent of prodrop_instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('prodrop_instructions.stopped', globalClock.getTime());
    prodropInstructionKey.stop();
    // the Routine "prodrop_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var prodrop_trials;
function prodrop_trialsLoopBegin(prodrop_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    prodrop_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'prodrop_conditions.xlsx', [Number.parseInt((Math.random() * 10))]),
      seed: undefined, name: 'prodrop_trials'
    });
    psychoJS.experiment.addLoop(prodrop_trials); // add the loop to the experiment
    currentLoop = prodrop_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisProdrop_trial of prodrop_trials) {
      snapshot = prodrop_trials.getSnapshot();
      prodrop_trialsLoopScheduler.add(importConditions(snapshot));
      prodrop_trialsLoopScheduler.add(prodrop_trialRoutineBegin(snapshot));
      prodrop_trialsLoopScheduler.add(prodrop_trialRoutineEachFrame());
      prodrop_trialsLoopScheduler.add(prodrop_trialRoutineEnd(snapshot));
      prodrop_trialsLoopScheduler.add(prodrop_trialsLoopEndIteration(prodrop_trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function prodrop_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(prodrop_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function prodrop_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var cs_trials;
function cs_trialsLoopBegin(cs_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    cs_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'cs_conditions.xlsx', csOrder),
      seed: undefined, name: 'cs_trials'
    });
    psychoJS.experiment.addLoop(cs_trials); // add the loop to the experiment
    currentLoop = cs_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisCs_trial of cs_trials) {
      snapshot = cs_trials.getSnapshot();
      cs_trialsLoopScheduler.add(importConditions(snapshot));
      cs_trialsLoopScheduler.add(cs_trialRoutineBegin(snapshot));
      cs_trialsLoopScheduler.add(cs_trialRoutineEachFrame());
      cs_trialsLoopScheduler.add(cs_trialRoutineEnd(snapshot));
      cs_trialsLoopScheduler.add(cs_trialsLoopEndIteration(cs_trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function cs_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(cs_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function cs_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var readaloud_trials;
function readaloud_trialsLoopBegin(readaloud_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    readaloud_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'readaloud_conditions.xlsx',
      seed: undefined, name: 'readaloud_trials'
    });
    psychoJS.experiment.addLoop(readaloud_trials); // add the loop to the experiment
    currentLoop = readaloud_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisReadaloud_trial of readaloud_trials) {
      snapshot = readaloud_trials.getSnapshot();
      readaloud_trialsLoopScheduler.add(importConditions(snapshot));
      readaloud_trialsLoopScheduler.add(readaloud_trialRoutineBegin(snapshot));
      readaloud_trialsLoopScheduler.add(readaloud_trialRoutineEachFrame());
      readaloud_trialsLoopScheduler.add(readaloud_trialRoutineEnd(snapshot));
      readaloud_trialsLoopScheduler.add(readaloud_trialsLoopEndIteration(readaloud_trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function readaloud_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(readaloud_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function readaloud_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var prodrop_trialMaxDurationReached;
var prodrop_trialMaxDuration;
var prodrop_trialComponents;
function prodrop_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prodrop_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prodrop_trialClock.reset(routineTimer.getTime());
    prodropTimer.setPos(getResponsiveTimerPosition());
    prodropTimer.setText('02:00');
    prodropTimer.setAutoDraw(true);
    routineTimer.add(120.000000);
    prodrop_trialMaxDurationReached = false;
    // update component parameters for each repeat
    prodropImage.setImage(image);
    prodropQuestion.setText(question);
    prodropRecording.setPolicyWhenFull('warn');
    psychoJS.experiment.addData('prodrop_trial.started', globalClock.getTime());
    prodrop_trialMaxDuration = null
    // keep track of which components have finished
    prodrop_trialComponents = [];
    prodrop_trialComponents.push(prodropImage);
    prodrop_trialComponents.push(prodropQuestion);
    prodrop_trialComponents.push(prodropRecording);
    
    for (const thisComponent of prodrop_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function prodrop_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prodrop_trial' ---
    // get current time
    t = prodrop_trialClock.getTime();
    prodropTimer.setText(formatTimer(120 - t, true));
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *prodropImage* updates
    if (t >= 0.0 && prodropImage.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prodropImage.tStart = t;  // (not accounting for frame time here)
      prodropImage.frameNStart = frameN;  // exact frame index
      
      prodropImage.setAutoDraw(true);
    }
    
    
    // if prodropImage is active this frame...
    if (prodropImage.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 120 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (prodropImage.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      prodropImage.tStop = t;  // not accounting for scr refresh
      prodropImage.frameNStop = frameN;  // exact frame index
      // update status
      prodropImage.status = PsychoJS.Status.FINISHED;
      prodropImage.setAutoDraw(false);
    }
    
    
    // *prodropQuestion* updates
    if (t >= 0.0 && prodropQuestion.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prodropQuestion.tStart = t;  // (not accounting for frame time here)
      prodropQuestion.frameNStart = frameN;  // exact frame index
      
      prodropQuestion.setAutoDraw(true);
    }
    
    
    // if prodropQuestion is active this frame...
    if (prodropQuestion.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 120 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (prodropQuestion.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      prodropQuestion.tStop = t;  // not accounting for scr refresh
      prodropQuestion.frameNStop = frameN;  // exact frame index
      // update status
      prodropQuestion.status = PsychoJS.Status.FINISHED;
      prodropQuestion.setAutoDraw(false);
    }
    
    if (t >= 0.0 && prodropRecording.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prodropRecording.tStart = t;  // (not accounting for frame time here)
      prodropRecording.frameNStart = frameN;  // exact frame index
      
      await prodropRecording.start();
    }
    frameRemains = 0.0 + 120 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (prodropRecording.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      prodropRecording.tStop = t;  // not accounting for scr refresh
      prodropRecording.frameNStop = frameN;  // exact frame index
      prodropRecording.pause();
      prodropRecording.status = PsychoJS.Status.FINISHED;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of prodrop_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function prodrop_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'prodrop_trial' ---
    for (const thisComponent of prodrop_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('prodrop_trial.stopped', globalClock.getTime());
    prodropTimer.setAutoDraw(false);
    // stop the microphone (make the audio data ready for upload)
    // The Builder timer pauses this recorder at 120 seconds; set its state to
    // PAUSED before stop() so the final WebM chunk is flushed into the recording.
    prodropRecording._status = PsychoJS.Status.PAUSED;
    await prodropRecording.stop();

    // construct a filename for this recording
    thisFilename = 'recording_prodropRecording_' + currentLoop.name + '_' + currentLoop.thisN
    // get the recording
    prodropRecording.lastClip = await prodropRecording.getRecording({
      tag: thisFilename + '_' + util.MonotonicClock.getDateStr(),
      flush: false
    });
    psychoJS.experiment.addData('prodropRecording.clip', thisFilename);
    // Upload this recording in the background while the participant continues.
    queueAudioUpload(`Prodrop_${Date.now()}.webm`, prodropRecording.lastClip.data);
    if (routineForceEnded) {
        routineTimer.reset();} else if (prodrop_trialMaxDurationReached) {
        prodrop_trialClock.add(prodrop_trialMaxDuration);
    } else {
        prodrop_trialClock.add(120.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var cs_instructionsMaxDurationReached;
var _csInstructionKey_allKeys;
var cs_instructionsMaxDuration;
var cs_instructionsComponents;
function cs_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'cs_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    cs_instructionsClock.reset();
    routineTimer.reset();
    cs_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    csInstructionKey.keys = undefined;
    csInstructionKey.rt = undefined;
    _csInstructionKey_allKeys = [];
    psychoJS.experiment.addData('cs_instructions.started', globalClock.getTime());
    cs_instructionsMaxDuration = null
    // keep track of which components have finished
    cs_instructionsComponents = [];
    cs_instructionsComponents.push(csInstructionText);
    cs_instructionsComponents.push(csInstructionKey);
    
    for (const thisComponent of cs_instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function cs_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'cs_instructions' ---
    // get current time
    t = cs_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *csInstructionText* updates
    if (t >= 0.0 && csInstructionText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      csInstructionText.tStart = t;  // (not accounting for frame time here)
      csInstructionText.frameNStart = frameN;  // exact frame index
      
      csInstructionText.setAutoDraw(true);
    }
    
    
    // if csInstructionText is active this frame...
    if (csInstructionText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *csInstructionKey* updates
    if (t >= 0.0 && csInstructionKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      csInstructionKey.tStart = t;  // (not accounting for frame time here)
      csInstructionKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { csInstructionKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { csInstructionKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { csInstructionKey.clearEvents(); });
    }
    
    // if csInstructionKey is active this frame...
    if (csInstructionKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = csInstructionKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _csInstructionKey_allKeys = _csInstructionKey_allKeys.concat(theseKeys);
      if (_csInstructionKey_allKeys.length > 0) {
        csInstructionKey.keys = _csInstructionKey_allKeys[_csInstructionKey_allKeys.length - 1].name;  // just the last key pressed
        csInstructionKey.rt = _csInstructionKey_allKeys[_csInstructionKey_allKeys.length - 1].rt;
        csInstructionKey.duration = _csInstructionKey_allKeys[_csInstructionKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of cs_instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function cs_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'cs_instructions' ---
    for (const thisComponent of cs_instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('cs_instructions.stopped', globalClock.getTime());
    csInstructionKey.stop();
    // the Routine "cs_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var cs_order_setupMaxDurationReached;
var cs_order_setupMaxDuration;
var cs_order_setupComponents;
function cs_order_setupRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'cs_order_setup' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    cs_order_setupClock.reset();
    routineTimer.reset();
    cs_order_setupMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('cs_order_setup.started', globalClock.getTime());
    cs_order_setupMaxDuration = null
    // keep track of which components have finished
    cs_order_setupComponents = [];
    
    for (const thisComponent of cs_order_setupComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function cs_order_setupRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'cs_order_setup' ---
    // get current time
    t = cs_order_setupClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of cs_order_setupComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function cs_order_setupRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'cs_order_setup' ---
    for (const thisComponent of cs_order_setupComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('cs_order_setup.stopped', globalClock.getTime());
    // the Routine "cs_order_setup" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var cs_trialMaxDurationReached;
var _csAnswerKey_allKeys;
var cs_trialMaxDuration;
var cs_trialComponents;
function cs_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'cs_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    cs_trialClock.reset();
    csTimer.setPos(getResponsiveTimerPosition());
    csTimer.setText('00:00');
    csTimer.setAutoDraw(true);
    routineTimer.reset();
    cs_trialMaxDurationReached = false;
    // update component parameters for each repeat
    csQuestion.setText(question);
    csRecording.setPolicyWhenFull('warn');
    csAnswerKey.keys = undefined;
    csAnswerKey.rt = undefined;
    _csAnswerKey_allKeys = [];
    psychoJS.experiment.addData('cs_trial.started', globalClock.getTime());
    cs_trialMaxDuration = null
    // keep track of which components have finished
    cs_trialComponents = [];
    cs_trialComponents.push(csQuestion);
    cs_trialComponents.push(csRecording);
    cs_trialComponents.push(csAnswerKey);
    
    for (const thisComponent of cs_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function cs_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'cs_trial' ---
    // get current time
    t = cs_trialClock.getTime();
    csTimer.setText(formatTimer(t));
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *csQuestion* updates
    if (t >= 0.0 && csQuestion.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      csQuestion.tStart = t;  // (not accounting for frame time here)
      csQuestion.frameNStart = frameN;  // exact frame index
      
      csQuestion.setAutoDraw(true);
    }
    
    
    // if csQuestion is active this frame...
    if (csQuestion.status === PsychoJS.Status.STARTED) {
    }
    
    if (t >= 0.0 && csRecording.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      csRecording.tStart = t;  // (not accounting for frame time here)
      csRecording.frameNStart = frameN;  // exact frame index
      
      await csRecording.start();
    }
    
    // *csAnswerKey* updates
    if (t >= 0.0 && csAnswerKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      csAnswerKey.tStart = t;  // (not accounting for frame time here)
      csAnswerKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { csAnswerKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { csAnswerKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { csAnswerKey.clearEvents(); });
    }
    
    // if csAnswerKey is active this frame...
    if (csAnswerKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = csAnswerKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _csAnswerKey_allKeys = _csAnswerKey_allKeys.concat(theseKeys);
      if (_csAnswerKey_allKeys.length > 0) {
        csAnswerKey.keys = _csAnswerKey_allKeys[_csAnswerKey_allKeys.length - 1].name;  // just the last key pressed
        csAnswerKey.rt = _csAnswerKey_allKeys[_csAnswerKey_allKeys.length - 1].rt;
        csAnswerKey.duration = _csAnswerKey_allKeys[_csAnswerKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of cs_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function cs_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'cs_trial' ---
    for (const thisComponent of cs_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('cs_trial.stopped', globalClock.getTime());
    csTimer.setAutoDraw(false);
    // stop the microphone (make the audio data ready for upload)
    await csRecording.stop();
    // construct a filename for this recording
    thisFilename = 'recording_csRecording_' + currentLoop.name + '_' + currentLoop.thisN
    // get the recording
    csRecording.lastClip = await csRecording.getRecording({
      tag: thisFilename + '_' + util.MonotonicClock.getDateStr(),
      flush: false
    });
    psychoJS.experiment.addData('csRecording.clip', thisFilename);
    // Upload this response in the background before the next question is completed.
    csAnswerKey.stop();
    csRecordingIndex += 1;
    queueAudioUpload(`CS_${csRecordingIndex}_${Date.now()}.webm`, csRecording.lastClip.data);
    // the Routine "cs_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var readaloud_instructionsMaxDurationReached;
var _readaloudInstructionKey_allKeys;
var readaloud_instructionsMaxDuration;
var readaloud_instructionsComponents;
function readaloud_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'readaloud_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    readaloud_instructionsClock.reset();
    routineTimer.reset();
    readaloud_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    readaloudInstructionKey.keys = undefined;
    readaloudInstructionKey.rt = undefined;
    _readaloudInstructionKey_allKeys = [];
    psychoJS.experiment.addData('readaloud_instructions.started', globalClock.getTime());
    readaloud_instructionsMaxDuration = null
    // keep track of which components have finished
    readaloud_instructionsComponents = [];
    readaloud_instructionsComponents.push(readaloudInstructionText);
    readaloud_instructionsComponents.push(readaloudInstructionKey);
    
    for (const thisComponent of readaloud_instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function readaloud_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'readaloud_instructions' ---
    // get current time
    t = readaloud_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *readaloudInstructionText* updates
    if (t >= 0.0 && readaloudInstructionText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      readaloudInstructionText.tStart = t;  // (not accounting for frame time here)
      readaloudInstructionText.frameNStart = frameN;  // exact frame index
      
      readaloudInstructionText.setAutoDraw(true);
    }
    
    
    // if readaloudInstructionText is active this frame...
    if (readaloudInstructionText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *readaloudInstructionKey* updates
    if (t >= 0.0 && readaloudInstructionKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      readaloudInstructionKey.tStart = t;  // (not accounting for frame time here)
      readaloudInstructionKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { readaloudInstructionKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { readaloudInstructionKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { readaloudInstructionKey.clearEvents(); });
    }
    
    // if readaloudInstructionKey is active this frame...
    if (readaloudInstructionKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = readaloudInstructionKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _readaloudInstructionKey_allKeys = _readaloudInstructionKey_allKeys.concat(theseKeys);
      if (_readaloudInstructionKey_allKeys.length > 0) {
        readaloudInstructionKey.keys = _readaloudInstructionKey_allKeys[_readaloudInstructionKey_allKeys.length - 1].name;  // just the last key pressed
        readaloudInstructionKey.rt = _readaloudInstructionKey_allKeys[_readaloudInstructionKey_allKeys.length - 1].rt;
        readaloudInstructionKey.duration = _readaloudInstructionKey_allKeys[_readaloudInstructionKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of readaloud_instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function readaloud_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'readaloud_instructions' ---
    for (const thisComponent of readaloud_instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('readaloud_instructions.stopped', globalClock.getTime());
    readaloudInstructionKey.stop();
    // the Routine "readaloud_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var readaloud_trialMaxDurationReached;
var _readaloudKey_allKeys;
var readaloud_trialMaxDuration;
var readaloud_trialComponents;
function readaloud_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'readaloud_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    readaloud_trialClock.reset();
    readaloudTimer.setPos(getResponsiveTimerPosition());
    readaloudTimer.setText('00:00');
    readaloudTimer.setAutoDraw(true);
    routineTimer.reset();
    readaloud_trialMaxDurationReached = false;
    // update component parameters for each repeat
    readaloudText.setText(text);
    readaloudRecording.setPolicyWhenFull('warn');
    readaloudKey.keys = undefined;
    readaloudKey.rt = undefined;
    _readaloudKey_allKeys = [];
    psychoJS.experiment.addData('readaloud_trial.started', globalClock.getTime());
    readaloud_trialMaxDuration = null
    // keep track of which components have finished
    readaloud_trialComponents = [];
    readaloud_trialComponents.push(readaloudText);
    readaloud_trialComponents.push(readaloudRecording);
    readaloud_trialComponents.push(readaloudKey);
    
    for (const thisComponent of readaloud_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function readaloud_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'readaloud_trial' ---
    // get current time
    t = readaloud_trialClock.getTime();
    readaloudTimer.setText(formatTimer(t));
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *readaloudText* updates
    if (t >= 0.0 && readaloudText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      readaloudText.tStart = t;  // (not accounting for frame time here)
      readaloudText.frameNStart = frameN;  // exact frame index
      
      readaloudText.setAutoDraw(true);
    }
    
    
    // if readaloudText is active this frame...
    if (readaloudText.status === PsychoJS.Status.STARTED) {
    }
    
    if (t >= 0.0 && readaloudRecording.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      readaloudRecording.tStart = t;  // (not accounting for frame time here)
      readaloudRecording.frameNStart = frameN;  // exact frame index
      
      await readaloudRecording.start();
    }
    
    // *readaloudKey* updates
    if (t >= 0.0 && readaloudKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      readaloudKey.tStart = t;  // (not accounting for frame time here)
      readaloudKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { readaloudKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { readaloudKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { readaloudKey.clearEvents(); });
    }
    
    // if readaloudKey is active this frame...
    if (readaloudKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = readaloudKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _readaloudKey_allKeys = _readaloudKey_allKeys.concat(theseKeys);
      if (_readaloudKey_allKeys.length > 0) {
        readaloudKey.keys = _readaloudKey_allKeys[_readaloudKey_allKeys.length - 1].name;  // just the last key pressed
        readaloudKey.rt = _readaloudKey_allKeys[_readaloudKey_allKeys.length - 1].rt;
        readaloudKey.duration = _readaloudKey_allKeys[_readaloudKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of readaloud_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function readaloud_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'readaloud_trial' ---
    for (const thisComponent of readaloud_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('readaloud_trial.stopped', globalClock.getTime());
    readaloudTimer.setAutoDraw(false);
    // stop the microphone (make the audio data ready for upload)
    await readaloudRecording.stop();
    // construct a filename for this recording
    thisFilename = 'recording_readaloudRecording_' + currentLoop.name + '_' + currentLoop.thisN
    // get the recording
    readaloudRecording.lastClip = await readaloudRecording.getRecording({
      tag: thisFilename + '_' + util.MonotonicClock.getDateStr(),
      flush: false
    });
    psychoJS.experiment.addData('readaloudRecording.clip', thisFilename);
    // Upload this passage in the background before the experiment ends.
    readaloudKey.stop();
    readaloudRecordingIndex += 1;
    queueAudioUpload(`ReadAloud_${readaloudRecordingIndex}_${Date.now()}.webm`, readaloudRecording.lastClip.data);
    // the Routine "readaloud_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var thank_youMaxDurationReached;
var _thankyouKey_allKeys;
var uploadFinished;
var uploadError;
var uploadPromise;
var uploadStage;
var lastThankYouDisplay;
var uploadExitWarningInstalled;
var thank_youMaxDuration;
var thank_youComponents;
function thank_youRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'thank_you' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    thank_youClock.reset();
    routineTimer.reset();
    thank_youMaxDurationReached = false;
    // update component parameters for each repeat
    thankyouKey.keys = undefined;
    thankyouKey.rt = undefined;
    _thankyouKey_allKeys = [];
    lastThankYouDisplay = '';
    
    uploadFinished = false;
    uploadError = null;
    uploadStage = "Finishing audio uploads";
    installUploadExitWarning();

    uploadPromise = (async () => {
        // Audio uploads have already been running in the background during the tasks.
        // Send the compact JSON data at the same time as any remaining audio uploads.
        uploadStage = "Uploading response data";
        const participantID = String(expInfo["participant"]);
        const dataJSON = JSON.stringify(psychoJS.experiment._trialsData);
        const jsonUpload = sendToDataPipe(
            "data",
            `${participantID}/${uploadSessionID}_data.json`,
            dataJSON
        );

        await Promise.all([...pendingAudioUploads, jsonUpload]);

        if (audioUploadErrors.length > 0) {
            throw new Error(`${audioUploadErrors.length} audio recording upload(s) failed. See the browser console for details.`);
        }

        uploadStage = "complete";
        console.log("All experiment audio and JSON data uploaded successfully.");
    })().catch(error => {
        uploadError = error;
        uploadStage = "failed";
        console.error("Final DataPipe upload failed:", error);
    }).finally(() => {
        uploadFinished = true;
        if (!uploadError) {
            window.removeEventListener("beforeunload", warnBeforeLeavingDuringUpload);
            uploadExitWarningInstalled = false;
        }
    });

    psychoJS.experiment.addData('thank_you.started', globalClock.getTime());
    thank_youMaxDuration = null
    // keep track of which components have finished
    thank_youComponents = [];
    thank_youComponents.push(thankyouText);
    thank_youComponents.push(thankyouKey);
    
    for (const thisComponent of thank_youComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}



function thank_youRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'thank_you' ---
    t = thank_youClock.getTime();

    let thankYouMessage;
    if (!uploadFinished) {
      thankYouMessage = `Experiment completed!\n\nUploading recordings: ${audioUploadCompleted}/${audioUploads.length}.\n\nPlease keep this page open.\n\n${uploadStage === "Uploading response data" ? "Sending response data..." : "Uploads are in progress."}`;
    } else if (uploadError) {
      thankYouMessage = `Upload could not be completed.\n\nKeep this page open and notify\nthe researcher. Some data may be missing.\n\nPress SPACE to close.`;
    } else {
      thankYouMessage = `Upload complete!\n\nAll recordings and response data\nhave been received.\n\nThank you for participating.\n\nPress SPACE to close.`;
    }
    if (thankYouMessage !== lastThankYouDisplay) {
      thankyouText.setText(thankYouMessage);
      lastThankYouDisplay = thankYouMessage;
    }

    frameN = frameN + 1;

    // Update thank-you text
    if (t >= 0.0 && thankyouText.status === PsychoJS.Status.NOT_STARTED) {
      thankyouText.tStart = t;
      thankyouText.frameNStart = frameN;
      thankyouText.setAutoDraw(true);
    }

    // Start keyboard
    if (t >= 0.0 && thankyouKey.status === PsychoJS.Status.NOT_STARTED) {
      psychoJS.window.callOnFlip(function () { thankyouKey.clock.reset(); });
      psychoJS.window.callOnFlip(function () { thankyouKey.start(); });
      psychoJS.window.callOnFlip(function () { thankyouKey.clearEvents(); });
    }

    // Check keyboard input
    if (thankyouKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = thankyouKey.getKeys({
        keyList: ['space'],
        waitRelease: false
      });

      _thankyouKey_allKeys = _thankyouKey_allKeys.concat(theseKeys);

      if (_thankyouKey_allKeys.length > 0) {
        if (uploadFinished) {
          thankyouKey.keys = _thankyouKey_allKeys[_thankyouKey_allKeys.length - 1].name;
          thankyouKey.rt = _thankyouKey_allKeys[_thankyouKey_allKeys.length - 1].rt;
          thankyouKey.duration = _thankyouKey_allKeys[_thankyouKey_allKeys.length - 1].duration;
          continueRoutine = false;
        } else if (uploadError) {
          console.error("Upload failed. Participant cannot safely finish.");
        }
      }
    }

    // Check for quit
    if (psychoJS.experiment.experimentEnded ||
        psychoJS.eventManager.getKeys({ keyList: ['escape'] }).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }

    // Check whether routine should terminate
    if (!continueRoutine) {
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }

    continueRoutine = false;

    for (const thisComponent of thank_youComponents) {
      if ('status' in thisComponent &&
          thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    }

    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}



function thank_youRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'thank_you' ---
    for (const thisComponent of thank_youComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('thank_you.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(thankyouKey.corr, level);
    }
    psychoJS.experiment.addData('thankyouKey.keys', thankyouKey.keys);
    if (typeof thankyouKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('thankyouKey.rt', thankyouKey.rt);
        psychoJS.experiment.addData('thankyouKey.duration', thankyouKey.duration);
        routineTimer.reset();
        }
    
    thankyouKey.stop();
    // the Routine "thank_you" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
