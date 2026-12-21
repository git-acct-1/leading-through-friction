function ExecuteScript(strId, triggerObject)
{
  switch (strId)
  {
      case "6RUcBqYpNTY":
        Script1(triggerObject);
        break;
      case "6k1mgr0CROp":
        Script2(triggerObject);
        break;
      case "6JBaWgor7Yw":
        Script3(triggerObject);
        break;
      case "6dIxHdMKwiZ":
        Script4(triggerObject);
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  const target = object('5ZkPjjPoNIo');
const duration = 750;
const easing = 'ease-out';
const id = '5WVWSKs5t9G';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function(triggerObject)
{
  const target = object('6AetnpHPZMI');
const duration = 750;
const easing = 'ease-out';
const id = '6F0xUOevFBg';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function(triggerObject)
{
  const target = object('6idsTv2qbQO');
const duration = 250;
const easing = 'ease-out';
const id = '62zKr0iE4dA';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function(triggerObject)
{
  const target = object('6dXAJ0tpi7z');
const duration = 250;
const easing = 'ease-out';
const id = '6WoNa7PFC19';
const bounceAmount = 1;
player.addForTriggers(
id,
target.animate(
player.emphasis.bounce(bounceAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

};
