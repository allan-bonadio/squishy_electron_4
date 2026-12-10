/*
** Doc Menu -- dropdown menu for reading online documentation
** Copyright (C) 2025-2026 Tactile Interactive, all rights reserved
*/




import React from 'react';
import PropTypes, {checkPropTypes} from 'prop-types';

import DocReader from './DocReader.js';
import './DocReader.scss';

// This is a menu into /public/doc for the user to find documentation from the /DocGen subdirectory.

//let traceReader = false;

const propTypes = {
	docTopic: PropTypes.string,
	docTitle: PropTypes.string,
	setDocTopic: PropTypes.func,
}

function DocMenu(props) {
	cfpt(propTypes, props);

	const handleSelect =
	(ev) => {
		//debugger;
		let target = ev.target;
		let topic = target.value;
		if (!topic || 'doc' == topic) {
			DocReader.close();
			return;
		}

		// find the actual <option selected; need its legend
		let title = '';
		for (let t = 1; t < target.length; t++) {
			let optionEl = target[t];
			if (topic == optionEl.value) {
				title = optionEl.textContent;
				break;
			}
		}
		if (!title) {
			// not in the menu, therefore illegal
			DocReader.close();
			return;
		}

		props.setDocTopic(topic, title);
	}

	return (
		<select id='DocMenu' name='DocMenu' onChange={handleSelect} value='docs'>
			<option value='docs' disabled >&nbsp; how</option>
			<option value='gettingStarted'>Getting Started</option>
			<option value='naturalWaves'>Natural Waves</option>
			<option value='digitalWaves'>Digital Waves</option>
			<option value='inspiration'>Inspiration</option>
		</select>
	);
}

export default DocMenu;
