<!--
title: Getting Started
description: Introduction to Squishy Electron
-->
<style>
	img {
		width: 36em;
		cursor: pointer;
	}
</style>
<script>

const handleClick = (ev) => {
	let img = ev.target;
	switch (img.style.width) {
		case '72em': img.style.width = '36em'; break;
		case '48em': img.style.width = '72em'; break;
		default: img.style.width = '48em';
	}
}

window.onload = () => {
	let imgs = document.body.querySelectorAll('img');
	for (let i = 0; i < imgs.length; i++) {
		let img = imgs[i];
		img.addEventListener('click', handleClick);
	}
}
</script>


# Getting Started

Squishy Electron simulates an electron, in its microscopic behavior.
To begin, click on the Start button in the lower left corner of the Electron Wave box.

<img src=overallApp.png />

## The Wave — The Electron

The rainbow colors show the phase of the wave,
<img src=wave1.png />
To scroll voltage, use ___shift___ with your mouse wheel.
To zoom in or out, use ___option___ or ___alt___ with wheel.

## Starting Wave

<img src=setWave.png />

## Starting Voltage

<img src=setVoltage2.png style='float: left' />
<video src=voltagePull.mp4 controls style='float: none' > </video>

To change the voltage shape, you can drag the offwhite voltage line on the main wave .
Hold down shift for a straighter line.
<div style='clear: both'></div>

## Size of Space

<img src=setSpace1.png />

## Integration

Integration means solving Schrodinger's Equation for each time step,
to see how the electron wave changes over time.
This might be limited by how fast your machine is.
<img src=setIntegration2.png />


## Feedback

We'd love to hear from you.  Just drop us an email!
<kbd>s</kbd><kbd>q</kbd><kbd>u</kbd><kbd>i</kbd><kbd>s</kbd><kbd>h</kbd><kbd>@</kbd><kbd>t</kbd><kbd>a</kbd><kbd>c</kbd><kbd>t</kbd><kbd>i</kbd><tt>l</tt><kbd>e</kbd><tt>i</tt><kbd>n</kbd><tt>t</tt><kbd>.</kbd><kbd>o</kbd><tt>r</tt><kbd>g</kbd>

