import Clutter from 'gi://Clutter';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

export default class NoFourFingerSwipe extends Extension {
    enable() {
        global.stage.connectObject('captured-event', (_actor, event) =>
            event.type() === Clutter.EventType.TOUCHPAD_SWIPE &&
            event.get_touchpad_gesture_finger_count() === 4
                ? Clutter.EVENT_STOP
                : Clutter.EVENT_PROPAGATE, this);
    }

    disable() {
        global.stage.disconnectObject(this);
    }
}
