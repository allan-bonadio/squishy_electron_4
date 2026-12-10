/*
** App -- top level JS for Squishy Electron
** Copyright (C) 2021-2026 Tactile Interactive, all rights reserved
*/

import React from 'react';

import SquishPanel from './sPanel/SquishPanel.js';
import CommonDialog from './widgets/CommonDialog.js';
import DocReader from './sPanel/DocReader.js';
import DocMenu from './sPanel/DocMenu.js';

import {cppActivePromise} from './engine/eEngine.js';
import './App.scss';


let traceResize = false;
let traceState = false;


class App extends React.Component {
	constructor(props) {
		super(props);
		if (!props) return;  // dunno why but suddenly this is happening a lot

		App.me = this;

		// see font sizer, below
		document.body.style.fontSize = localStorage.fontSize ?? '16px';

		this.state = {
			// somehow if we set these, we get strange sizing problems with the scroll bar.  ?? fixing i think
			// the canvas needs the literal width (in px) for its width attr.
			// We want it to exactly conform like it's a regular element.  So
			// put it in the  state and make sure it changes whenerver the
			// window width changes.  And pass it down.
			// no always get it from this.bodyWidth: 500,  // will be corrected a bit later

			// part of startup to get the q engine running
			cppRunning: false,

			// non-null when dialog is showing
			//dialogContent: null,

			docTopic: null,
			docTitle: null,
		};
		if (traceState)
			console.log(`init App state to:`, this.state);

		cppActivePromise.then(space =>{
			// there's lots of thens on this promise, so cppRunning
			// won't be on for many of them
			this.setState({cppRunning: true})

			// everything squishes around upon startup, especially
			// after the space is created, so do this a bit later
			setTimeout(this.widthDidChange, 300);
		});
	}

	// get the body width, fresh from the body
	get bodyWidth() {
		return document.body.clientWidth;
	}

	// respond properly whenever width changed (usually user & sizebox).  Cuz canvas & DocReader
	// needs to resize itself.  Don't bother passing it in; we'll do the right thing.
	widthDidChange = () => {
		this.setState({bodyWidth: document.body.clientWidth});  // triggers rerenders & resizes
		if (traceResize)
			console.log(`🍦 widthDidChange: bodyWidth= ${document.body.clientWidth}`);

		// the doc reader tries to track the window size
		// not anymore.  these function(s) are commented out. DocReader.setDimensions(this.bodyWidth);
	}

	setDocTopic = (docTopic, docTitle) => {
		this.setState({docTopic, docTitle});
	}

	// once at startup, shortly after first render
	componentDidMount() {
		let timeout;

		// keep track of any window width changes, to reset the canvas and svg
		// add listener only executed once
		window.addEventListener('resize', ev => {
			if (traceResize) {
				console.log(`🍦  resize ev, body.clientSize: `
					+` ${this.bodyWidth}  ${document.body.clientHeight}. \nevent`, ev);
			}
			console.assert(ev.currentTarget === window, `ev.currentTarget =?== window`);

			// another resize event!  postpone again
			if (timeout)
				clearTimeout(timeout);
			timeout = setTimeout(() => {
				// finally settled down
				timeout = null;
				this.widthDidChange();
			}, 300);

		});

		// parse URL args - only during app startup
		let locArgs = {};
		if (location.search) {	// eslint-disable-line no-restricted-globals
			let arArgs = location.search.substr(1).split('&');	// eslint-disable-line no-restricted-globals
			arArgs.forEach(pair =>{
				let [key, val] = pair.split('=');
				locArgs[key] = val ?? true;
			});

			// if they got the URL with ?anything on the end, that's
			// an arg.  If it's a topic, should be a frag,
			// otherwise it'll reload the page when it changes.
			for (let topic in locArgs) {
				// except for this
				if ('3D' == topic || '3d' == topic) {
					// if they are turning on and off 3d, that's a page reload
					window.enable3D = true;
				}
			}
		}

	}

	/* ************************************************ Font Sizer */
	// make the font size of the clicked element the global size, and remember it
	setFontSize(ev) {
		let fontSize = ev.target.style.fontSize;
		document.body.style.fontSize = fontSize;
		localStorage.fontSize = fontSize;
	}

	// render all these letter buttons.  Each is 1.25x bigger than the previous.
	renderFontSizer() {
		return <aside className='fontSizer'>
			<span style={{fontSize: '10.24px'}} onClick={this.setFontSize}>A</span>
			<span style={{fontSize: '12.8px'}} onClick={this.setFontSize}>A</span>
			<span style={{fontSize: '16px'}} onClick={this.setFontSize}>A</span>
			<span style={{fontSize: '20px'}} onClick={this.setFontSize}>A</span>
			<span style={{fontSize: '25px'}} onClick={this.setFontSize}>A</span>
		</aside>
	}
	/* ************************************************ CommonDialog */

	// To show the dialog, set the central component and dialog style to something other than null
	// To hide it again, set it to null.  This function does each.
	setDialog =
	(dialogContent, dialogStyle) => {
		// where does this style go to?!?!?!
		this.setState({dialogContent, dialogStyle});
	}


	/* ************************************************ App */

	render() {
		const s = this.state;
		if (traceState)
			dblog(`render App, state:`, s);

		// problem with DocReader: sometimes it reopens the whole app!
		// if (window !== top) {
		// 	window.close();  // i don't think this works
		// 	return '';
		// }
		// all that does is present a black, empty doc reader

		// until things start up.  Must always have a className SquishPanel for tooOldTerminate()
		let sqPanel;
		if (s.cppRunning) {
			// real squishpanel
			sqPanel = <SquishPanel className='SquishPanel' bodyWidth={document.body.clientWidth} />;
			if (traceResize) {
				console.log(`🍦 App renders SquishPanel when cppRunning, `
					+`body.clientWidth=${document.body.clientWidth}  `
					+ `this.bodyWidth=${document.body.clientWidth} this.appEl=`, this.appEl);
			}
		}
		else {
			// spinner tells ppl we're working on it
			sqPanel= <div className='SquishPanel' >
				<img className='spinner' alt='spinner' src='/images/eclipseOnTransparent.gif' />
			</div>;
			if (traceState) {
				console.log(`🍦 render when NOT cppRunning, body.clientWidth=${document.body.clientWidth}`);
			}
		}

		return (
			<main className="App" ref={el => this.appEl = el} >
				<div className="App-header">
					<DocMenu bodyWidth={document.body.clientWidth}
							docTopic={this.state.docTopic} docTitle={this.state.docTitle}
							setDocTopic={this.setDocTopic} />
					&nbsp; &nbsp;
					<div className='sqTitle' >Squishy Electron</div>
					<img className='splatImage' src='/images/splat.png'
						alt='squishy icon'/>
					{this.renderFontSizer()}
					<div className='vision'>Quantum Mechanics you
						<br/>can get your hands around</div>
					<div className='floatEnder' />
				</div>
				<DocReader  bodyWidth={document.body.clientWidth}
						docTopic={this.state.docTopic} docTitle={this.state.docTitle} />

				{sqPanel}

				<CommonDialog	dialogContent={s.dialogContent} setDialog={this.setDialog} />
				<footer>
					<aside id='traceOnScreen'>
						<p className='A' />
						<p className='B' />
						<p className='C' />
					</aside>

					<img id='emscriptenLogo' src='logos/emscriptenLogo.svg'
						alt='powered by Emscripten'/>
					<img id='webassemblyLogo' src='logos/webassemblyLogo.svg'
						alt='powered by WebAssembly'/>
					<img id='webglLogo' src='logos/webglLogo.svg'
						alt='powered by WebGL'/>
				</footer>
			</main>
		);
	}
}

export default App;

