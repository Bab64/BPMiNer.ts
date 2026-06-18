/** WebPack configuration (this code does not work in the browser) */
// import BpmnJS from 'bpmn-js'; // See "Global.d.ts"...
import BpmnJS from 'bpmn-js/dist/bpmn-navigated-viewer.production.min.js'; // See "Global.d.ts"...
import html2canvas from 'html2canvas';
import BPMiNer, {Test_case} from "./BPMiNer";
/** End of WebPack configuration */

// declare const BpmnJS: any;
// declare const html2canvas: any;
// import BPMiNer, {Test_case} from "./BPMiNer.js";

class LiveBPMN {
    /** HTML */
    static HTML_input_element: HTMLInputElement;
    static TC14_: HTMLSpanElement;
    /** End of HTML */
    static readonly Reload = 'Reload';
    static readonly TEST_CASES: Array<{ execution: BPMiNer | null, name: null | string }> = [
        { // '0'
            execution: new BPMiNer("./SHOW_ROOM/Tutorial.bpmn"),
            name: "Tutorial"
        },
        { // '1'
            execution: new BPMiNer("./SHOW_ROOM/Boundary_events.bpmn"),
            name: "Boundary event"
        },
        { // '2'
            execution: new BPMiNer("./SHOW_ROOM/OCEB_2_P_114.bpmn"),
            name: "Cancel & compensation event"
        },
        { // '3'
            execution: new BPMiNer("./SHOW_ROOM/Complex_gateway.bpmn"),
            name: "Complex gateway"
        },
        { // '4'
            execution: new BPMiNer("./SHOW_ROOM/Evolve_test_software.bpmn"),
            name: "Conditional and default flow"
        },
        { // '5'
            execution: new BPMiNer("./SHOW_ROOM/Chemistry.bpmn"),
            name: "Embedded subprocess"
        },
        { // '6'
            execution: new BPMiNer("./SHOW_ROOM/Meal.bpmn"),
            name: "Event subprocess"
        },
        { // '7'
            execution: new BPMiNer("./SHOW_ROOM/Speed_dating.bpmn"),
            name: "Event-based gateway"
        },
        { // '8'
            execution: new BPMiNer("./SHOW_ROOM/Exclusive_inclusive_gateway.bpmn"),
            name: "Exclusive & inclusive gateway"
        },
        { // '9'
            execution: new BPMiNer("./SHOW_ROOM/Message_.bpmn"),
            name: "Message event"
        },
        { // '10'
            execution: new BPMiNer("./SHOW_ROOM/Parallel_inclusive_gateway.bpmn"),
            name: "Parallel & inclusive gateway"
        },
        { // '11'
            execution: new BPMiNer("./SHOW_ROOM/Signal.bpmn"),
            name: "Signal event"
        },
        { // '12'
            execution: new BPMiNer("./SHOW_ROOM/Terminate.bpmn"),
            name: "Terminate event"
        },
        { // '13'
            execution: new BPMiNer("./SHOW_ROOM/Rendez_vous_.bpmn"),
            name: "Timer event"
        },
        { // '14'
            execution: null,
            name: null
        },
        { // '15'
            execution: null,
            name: null
        },
        { // '16'
            execution: new BPMiNer("./SHOW_ROOM/Teletravail.bpmn"),
            name: "Telework approval"
        },
        { // '17'
            execution: new BPMiNer("./SHOW_ROOM/BCMS_Req._1.bpmn"),
            name: "Crisis management -start & end-"
        },
        { // '18'
            execution: new BPMiNer("./SHOW_ROOM/BCMS_Req._2.bpmn"),
            name: "Crisis management -coordination-"
        },
        { // '19'
            execution: new BPMiNer("./SHOW_ROOM/NYC_MOMA_drop_off_.bpmn"),
            name: "Belongings' drop-off"
        }
    ];

    static Change_screen(screen = "LiveBPMN") {
        // if (BPMiNer.Trace)
        //     window.console.assert(window.document.readyState !== 'loading');
        const screens: HTMLCollection = window.document.getElementsByClassName("Screen");
        for (let i = 0; i < screens.length; i++)
            screens.item(i)!.setAttribute('style', 'visibility: hidden;');
        window.document.getElementById(screen)!.setAttribute('style', 'visibility: visible;');
        if (screen === "LiveBPMN")
            LiveBPMN.TC14_.textContent = window.history.state.name;
        else
            LiveBPMN.TC14_.innerHTML = "&nbsp;";
    }

    static readonly Disable_drag_and_drop = (): void => {
        // 'preventDefault' in 'dragover' is MANDATORY to later control 'drop':
        window.document.body.addEventListener('dragover', (event: DragEvent) => {
            event.preventDefault();
            event.stopImmediatePropagation();
        }, false);
        window.document.body.addEventListener('drop', (event: DragEvent) => {
            event.preventDefault();
            event.stopImmediatePropagation();
        }, false);
    };

    static Set_current_test_case(test_case: Test_case) {
        window.history.replaceState({index: test_case.index, name: test_case.name, XML: test_case.XML}, "");
        LiveBPMN.TC14_.textContent = test_case.name;
    }
}

window.addEventListener('contextmenu', (me) => {
    // if (BPMiNer.Trace)
    //     window.console.assert(window.document.readyState !== 'loading');
    me.preventDefault();
    LiveBPMN.HTML_input_element.click();
});

window.addEventListener('DOMContentLoaded', async () => {
    LiveBPMN.Disable_drag_and_drop();

    window.document.getElementById("Camera")!.addEventListener('click', event => {
        html2canvas(window.document.querySelector(".Screen")!).then((canvas: HTMLCanvasElement) => {
            const download = window.document.getElementById("Download") as HTMLAnchorElement;
            download.href = canvas.toDataURL();
            download.download = window.history.state.name + '.png';
            download.click();
        });
    });
    window.document.getElementById("Reload")!.addEventListener('click', event => window.document.body.dispatchEvent(new Event(LiveBPMN.Reload)), false);

    window.document.getElementById("Copyright")!.addEventListener('mouseenter', event => LiveBPMN.Change_screen("Copyright_"), false);
    window.document.getElementById("Copyright")!.addEventListener('mouseleave', event => LiveBPMN.Change_screen(), false);
    window.document.getElementById("Information")!.addEventListener('mouseenter', event => LiveBPMN.Change_screen("Information_"), false);
    window.document.getElementById("Information")!.addEventListener('mouseleave', event => LiveBPMN.Change_screen(), false);

    LiveBPMN.HTML_input_element = window.document.createElement('input');
    LiveBPMN.HTML_input_element.type = 'file';
    LiveBPMN.HTML_input_element.onchange = async (event) => {
        if ((event.target as HTMLInputElement).files!.length > 0) {
            LiveBPMN.TEST_CASES[14].name = (event.target as HTMLInputElement).files![0].name.substring(0, (event.target as HTMLInputElement).files![0].name.indexOf("."));
            LiveBPMN.TEST_CASES[14].execution = new BPMiNer(await (event.target as HTMLInputElement).files![0].text(), true);
            LiveBPMN.Set_current_test_case(
                {
                    index: 14,
                    name: LiveBPMN.TEST_CASES[14].name,
                    XML: await LiveBPMN.TEST_CASES[14].execution.XML
                }
            );
            window.document.body.dispatchEvent(new Event(LiveBPMN.Reload));
            LiveBPMN.Change_screen();
        }
    };

    const liveBPMN = window.document.getElementById("LiveBPMN") as HTMLDivElement; // See "LiveBPMN" as id. in 'index.html'...

    // https://github.com/bpmn-io/bpmn-js/blob/main/lib/Viewer.js
    // https://github.com/bpmn-io/bpmn-js/blob/main/lib/NavigatedViewer.js
    /** NavigatedViewer is used to get (see 'LiveBPMN.com.html') scrolling with mouse */
    BPMiNer.Viewer = new BpmnJS({container: liveBPMN});

    /** TEST */
    // (function (): void { // Visualize API of 'BPMiNer.Viewer'
    //     const functions = [];
    //     for (const f in BPMiNer.Viewer)
    //         if (typeof BPMiNer.Viewer[f] === "function" /*&& BPMiNer.Viewer.hasOwnProperty(f)*/) // Inherited functions (with comment) as well...
    //             functions.push(f);
    //     //window.alert("BPMiNer.Viewer API: " + functions.join(" - "));
    // })();

    // const overlays = BPMiNer.Viewer.get('overlays'); // https://github.com/bpmn-io/bpmn-js-examples/tree/master/overlays
    // (function (): void { // BPMiNer._Display_overlays_API(); -> get - add - remove - show - hide - clear
    //     const functions = [];
    //     for (const f in overlays)
    //         if (typeof overlays[f] === "function" && overlays.hasOwnProperty(f)) // Inherited functions (with comment) as well...
    //             functions.push(f);
    //     window.alert(functions.join(" - "));
    // })();
    /** End of TEST */

    window.addEventListener('fit-viewport', () => BPMiNer.Viewer.get('canvas').zoom('fit-viewport'));

    window.document.body.addEventListener(LiveBPMN.Reload, () => {
        LiveBPMN.TEST_CASES[window.history.state.index].execution!.execute().catch(error => window.alert("LiveBPMN: " + error));
    });

    LiveBPMN.TC14_ = window.document.getElementById("TC14_") as HTMLSpanElement;
    const collection: HTMLCollection = window.document.getElementsByClassName("TC");
    for (let i = 0; i < 14; i++) { // Test case positions [0-13]
        collection.item(i)!.addEventListener('click', async event => {
            LiveBPMN.Set_current_test_case(
                {
                    index: i,
                    name: LiveBPMN.TEST_CASES[i].name!,
                    XML: await LiveBPMN.TEST_CASES[i].execution!.XML
                }
            );
            window.document.body.dispatchEvent(new Event(LiveBPMN.Reload));
            LiveBPMN.Change_screen();
        });
    }
    for (let i = 16; i < collection.length; i++) { // Business case positions [16-19]
        collection.item(i)!.addEventListener('click', async event => {
            LiveBPMN.Set_current_test_case(
                {
                    index: i,
                    name: LiveBPMN.TEST_CASES[i].name!,
                    XML: await LiveBPMN.TEST_CASES[i].execution!.XML
                }
            );
            window.document.body.dispatchEvent(new Event(LiveBPMN.Reload));
            LiveBPMN.Change_screen();
        });
    }
    // Launch tutorial:
    (collection.item(0) as HTMLDivElement).click();

    const welcome: HTMLDialogElement = window.document.getElementById("Welcome") as HTMLDialogElement;
    /** Code d'accès temporaire pour utilisation... */
    // let code = "";
    // window.addEventListener('keyup', event => {
    //     code += event.key;
    //     if (code.toUpperCase() === "FB")
    //         welcome.close();
    // }, false);
    welcome.onclick = event => {
        const rectangle = (event.target as HTMLDialogElement).getBoundingClientRect();
        if (rectangle.top <= event.clientY && event.clientY <= rectangle.top + rectangle.height && rectangle.left <= event.clientX && event.clientX <= rectangle.left + rectangle.width)
            welcome.close();
    };
    welcome.showModal();

    // (new BPMiNer('./TEST_CASES/StartErrorEvent.bpmn')).execute();

    /** Implicit parallelism (not handled) */
    // (new BPMiNer('./TEST_CASES/Implicit_parallelism/Implicit_parallelism.bpmn')).execute(); // Bug: visual problem on sequence flow
    // (new BPMiNer('./TEST_CASES/Implicit_parallelism/Very-complex-diagram.bpmn')).execute();
    /** End of implicit parallelism */

    /** Subtle join */
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Car_Kogito.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Exclusive_join.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Inclusive_join.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Parallel_join_blah.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Parallel_join_DEADLOCK.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Train.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Train_.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_subtle/Train_Kogito.bpmn')).execute();
    /** End of subtle join */

    /** Boundary event */
    /* OK */ // (new BPMiNer('./TEST_CASES/Boundary_event/Boundary_events.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/Boundary_event/Boundary_events_.bpmn')).execute(); // "Reentrance", "Terminate event" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/Boundary_event/Late_working.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Boundary_event/Laws.bpmn'); // "Event-based gateway" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/Boundary_event/OCEB_2_P_114.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/Boundary_event/OCEB_2_P_114_.bpmn')).execute();
    /** End of boundary event */

    /** Communication */
    /* OK */ // (new BPMiNer('./TEST_CASES/BCMS/BCMS_Req._1.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/BCMS/BCMS_Req._2.bpmn')).execute(); // "Event-based gateway" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/BCMS/BCMS_Req._3A.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/BCMS/BCMS_Req._3B.bpmn')).execute(); // "Event subprocess" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/Message.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/Communication/Message_.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/Noel.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/Signal.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/ThrowCatch.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/ThrowCatch_.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Communication/ThrowCatch__.bpmn');
    /** End of communication */

    /** Deadlock */
    /* OK */ // new BPMiNer('./TEST_CASES/Teletravail/Teletravail_DEADLOCK.bpmn'); // "Boundary event" as well...
    // /** End of deadlock */

    /** Event-based gateway */
    /* OK */ // new BPMiNer('./TEST_CASES/Event_based_gateway/Event_based_gateway.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/Event_based_gateway/Event_based_gateway_.bpmn')).execute();
    /** End of event-based gateway */

    /** Event subprocess */
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Event_subprocess.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Event_subprocess_.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Event_subprocess__.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Interruptible_event_subprocess.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/Event_subprocess/Meal.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Meal_.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Event_subprocess/Non_interruptible_event_subprocess.bpmn');
    /** Event subprocess */

    /** Loopback */
    /* OK */ // (new BPMiNer('./TEST_CASES/Chemistry/Chemistry.bpmn')).execute(); // "Boundary event" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/Chemistry/Chemistry_.bpmn'); // "Boundary event" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Evolve_test_software.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Hungry_eat.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Hungry_replete_EXC.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Hungry_replete_INC.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Peekaboo.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/Loopback/Loopback_versus_reentrance.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/Loopback/Loopback_versus_reentrance_.bpmn')).execute();
    /* Recursive parallelism */ // new BPMiNer('./TEST_CASES/Loopback/Sick.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/Loopback/Speed_dating.bpmn'); // "Event-based gateway" as well...
    /** End of loopback */

    /** NYC MOMA case study */
    /* OK */ // (new BPMiNer('./TEST_CASES/NYC_MOMA/NYC_MOMA_drop_off.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/NYC_MOMA/NYC_MOMA_drop_off_.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/NYC_MOMA/NYC_MOMA_pick_up.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/NYC_MOMA/NYC_MOMA_drop_off_pick_up.bpmn')).execute();
    /** End of NYC MOMA case study */

    /** Process ending */
    // (new BPMiNer('./TEST_CASES/Process_ending/Error.bpmn')).execute();
    // (new BPMiNer('./TEST_CASES/Process_ending/Error_.bpmn')).execute();
    // (new BPMiNer('./TEST_CASES/Process_ending/Multiple_ends_.bpmn')).execute();
    // (new BPMiNer('./TEST_CASES/Process_ending/Signal.bpmn')).execute();
    // (new BPMiNer('./TEST_CASES/Process_ending/Signal_.bpmn')).execute();
    // (new BPMiNer('./TEST_CASES/Process_ending/Signal__.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/Process_ending/Terminate.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/Process_ending/Terminate_.bpmn')).execute();
    /** End of process ending */

    /** Reentrance */
    /* OK */ // new BPMiNer('./TEST_CASES/Reentrance/Knock_knock_ring_ring.bpmn'); // "Event-based gateway" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/Reentrance/Reentrance.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/Teletravail/Teletravail.bpmn'); // "Boundary event" as well...
    /** End of reentrance */

    /** *No* 'JOIN' */
    /* OK */ // (new BPMiNer('./TEST_CASES/No_JOIN/Breakfast.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/No_JOIN/Breakfast_.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/No_JOIN/Breakfast__.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/No_JOIN/Exclusive_gateway_no_JOIN.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/No_JOIN/Exclusive_gateway_no_JOIN_.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/No_JOIN/Parallel_gateway_no_JOIN.bpmn');

    /** JOIN exclusive gateway */
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Event_based_gateway__.bpmn')).execute(); // "Event-based gateway" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Exclusive_gateway.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Exclusive_gateway_with_default.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Exclusive_gateway__.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Exclusive_gateway___.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Exclusive_inclusive_gateway.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Meeting.bpmn'); // JOIN exclusive gateway without corresponding FORK gateway
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Reentrance.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/Spend_night_time_XOR.bpmn')).execute(); // "Boundary event" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/TEST_CASE_1.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/TEST_CASE_1a.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_exclusive_gateway/TEST_CASE_1b.bpmn')).execute();

    /** JOIN inclusive gateway */
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Complex_gateway.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Inclusive_gateway.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Inclusive_gateway_with_default.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Inclusive_gateway_.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Inclusive_gateway__.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Inclusive_exclusive_gateway.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/Reentrance_.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/TEST_CASE_2.bpmn')).execute();
    /**
     * Le bogue vient du fait que l'événement 'END1' suite immédiatement la porte parallèle...
     * Comme la config. a peu d'intérêt en pratique, le bogue n'est pas traité pour l'instant :
     */
    /* BUG */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/TEST_CASE_2a.bpmn')).execute();
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_inclusive_gateway/TEST_CASE_2b.bpmn')).execute();

    /** JOIN parallel gateway */
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Event_based_gateway_Deadlock.bpmn'); // "Deadlock", "Event-based gateway" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Mom_and_dad.bpmn')).execute(); // JOIN parallel gateway without corresponding FORK gateway
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Parallel_gateway.bpmn');
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Parallel_gateway_.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Parallel_gateway__.bpmn')).execute();
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Parallel_inclusive_gateway.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Rendez_vous.bpmn')).execute(); // "Boundary event" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Rendez_vous_.bpmn'); // "Boundary event" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Rendez_vous__.bpmn'); // "Boundary event" as well...
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/Spend_night_time_Deadlock.bpmn')).execute(); // "Boundary event", "Deadlock" as well...
    /* OK */ // new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/TEST_CASE_3.bpmn');
    /* OK */ // (new BPMiNer('./TEST_CASES/JOIN_parallel_gateway/TEST_CASE_3a.bpmn')).execute();
    /** JOIN parallel gateway */

    /** Weird cases */
    /* OK */ // (new BPMiNer('./TEST_CASES/Weird/Weird.bpmn')).execute();
    /** End of weird cases */
});
