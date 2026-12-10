/*
** Doc Reader -- dialog content for reading online documentation
** Copyright (C) 2023-2026 Tactile Interactive, all rights reserved
*/

import React, {useState, useRef, useEffect} from 'react';
import PropTypes, {checkPropTypes} from 'prop-types';

import './DocReader.scss';
import CommonDialog from '../widgets/CommonDialog.js';

// This is a module for CommonDialog to read docs in from docGen and public/doc.
// a 'uri' is a url path relative to /public/doc

let traceReader = true;

// There is one and only one docReader component, alive always in the
// page, although not always visible
DocReader.dialogNode = null;
DocReader.bodyWidth = null;

const propTypes = {
	bodyWidth: PropTypes.number,
	docTopic: PropTypes.string,
	docTitle: PropTypes.string,
}

// this is a permanent part of the dom, in  <App, so no URL
function DocReader(props) {
	cfpt(propTypes, props);

	console.log(`DocReader props:`, props, `   is root app:`, window === top);
	// if (!props.docTopic || props.docTopic == 'doc')
	// 	return <dialog />;  // default not shown

	// the <dialog element itself, NOT a CommonDialog
	let dialogRef = useRef();
	if (dialogRef.current)
		DocReader.dialogNode = dialogRef.current;

	let uri = 'about:blank';
	if (props.docTopic) {
		uri = `/doc/${props.docTopic}/${props.docTopic}.html`;
		DocReader.dialogNode?.show();
	}
	else {
		DocReader.dialogNode?.close();
	}

	//  iframe needs height and width as attributes.  Blank if not showing.
	let margin = document.body.style.fontSize.replace(/px/, '') * 4;

	let iframe = (
		<iframe
			src={uri}
			name='DocReader' id='DocReader' title={props.docTitle}
			allow='fullscreen' referrerPolicy='no-referrer'
			width={window.innerWidth - margin}
			height={window.innerHeight - margin/2} >
		</iframe>
	);

	if (traceReader) {
		console.log(`📘 doc reader ${window !== top ? 'recursed' : 'top'} `
				+`  rendered with ${uri} with bodywidth=`,
			props.bodyWidth);
	}

	return (
		<dialog id='DocReader' ref={dialogRef} closedby='closerequest'  >
			<button className='lite x_close_box' onClick={DocReader.close}
				open={!!props.docTopic} style={{fontSize: 'small'}} >×</button>
			{iframe}
		</dialog>
	);
}

// DocReader.openWithTopic = function openWithTopic(topic, title) {
// 	// if (!DocReader.current)
// 	// 	return;
// 	let uri = topic;
// 	if (!/\//.test(topic)) {
// 		//uri = `#${topic}`;
// 		if (topic)
// 			uri = `/doc/${topic}/${topic}.html`;  // inherits scheme and domain from main page
// 		else
// 			uri = 'about:blank';
// 	}
// 	// title: what happens if the user surfs to a different doc page?
//
// 	// change in uri state triggers re-render
// 	DocReader.setOrigUri(uri);
// 	console.log(`DocReader.setOrigUri(${uri})`);
// 	if (DocReader.dialogNode) {
// 		if (topic) {
// 			let iframe = DocReader.dialogNode.querySelector('iframe');
// 			iframe.src = uri;
// 			//let iframe = DocReader.dialogNode.children[1];
// 			DocReader.dialogNode.show();
// 		}
// 		else {
// 			DocReader.dialogNode.hide();
// 		}
// 	}
// };

// open the DocReader for the current frag (hash) topic, or close if no frag.
// DocReader.openDocForCurrentHash = () => {
// 	//debugger;
// 	let topic = location.hash.substr(1);	// eslint-disable-line no-restricted-globals
// 	let docMenu = document.getElementById('DocMenu');
//
// 	// look it up.  bad topics go bananas
// 	for (let item = 1; item < docMenu.length; item++) {
// 		let itemTopic = docMenu[item].value;
// 		if (topic == itemTopic) {
// 			DocReader.openWithTopic(topic);
// 			return;
// 		}
// 	}
//
// 	DocReader.close();
// }

DocReader.close = function closeDocReader() {
	DocReader.dialogNode?.close();
	//location = `#`;
};

export default DocReader;
