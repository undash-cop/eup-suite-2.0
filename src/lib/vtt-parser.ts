/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-ignore
export interface Subtitle {
	id: number;
	startTime: string | number;
	endTime: string | number;
	text: string;
}

interface IItems {
	fromVtt: (data: string, timeFormat?: 'ms' | 's' | undefined, isYoutubeAutoTranscript?: boolean) => Subtitle[];
	toVtt: (data: Subtitle[]) => string;
}

const parser = (function () {
	/**
	 * Converts SubRip subtitles into array of objects
	 * [{
	 *     id:        `Number of subtitle`
	 *     startTime: `Start time of subtitle`
	 *     endTime:   `End time of subtitle
	 *     text: `Text of subtitle`
	 * }]
	 *
	 * @param  {string}  data SubRip suntitles string
	 * @param  {boolean} ms   Optional: use milliseconds for startTime and endTime
	 * @param timeFormat
	 * @param isYoutubeAutoTranscript
	 * @returns {Array}
	 */
	const fromVtt = function (data: string, timeFormat?: 'ms' | 's' | undefined, isYoutubeAutoTranscript?: boolean) {
		const useYoutubeAutoTranscript = isYoutubeAutoTranscript ? true : false;
		let copiedData: any = data.replace(/\r/g, '');

		const regex = /(\d+)?\n?(\d{2}:\d{2}:\d{2}[,.]\d{3}) --> (\d{2}:\d{2}:\d{2}[,.]\d{3}).*\n/g;
		const regex2 = /(\d+)?\n?(\d{2}:\d{2}[,.]\d{3}) --> (\d{2}:\d{2}[,.]\d{3}).*\n/g;

		const lines = copiedData.split('\n\n');

		const pattern = new RegExp(regex);
		// 00:00:00.100 --> 00:00:00.200
		const isHourMinuteSecond = pattern.test(lines[1]);
		if (isHourMinuteSecond) {
			copiedData = copiedData.split(regex);
		} else {
			// 00:00.100 --> 00:00.200
			const isMinuteSecond = new RegExp(regex2).test(lines[1]);
			if (isMinuteSecond) {
				copiedData = copiedData.split(regex2);
			} else {
				return [];
			}
		}
		copiedData.shift();
		const items: any = [];
		for (let i = 0; i < copiedData.length; i += 4) {
			let text = copiedData[i + 3];
			if (useYoutubeAutoTranscript) {
				text = text.split('\n');
				text.shift();
				text = text.join('\n');
			}
			if (text.trim().length === 0) continue;
			items.push({
				id: copiedData[i] ? +copiedData[i].trim() : items.length + 1,
				startTime: changeTimeFormat(copiedData[i + 1].trim(), timeFormat),
				endTime: changeTimeFormat(copiedData[i + 2].trim(), timeFormat),
				text: text.trim(),
			});
		}
		return items;
	};

	const msTime = function (val: any) {
		const measures = [3600000, 60000, 1000];
		const time = [];

		for (const i in measures) {
			let res = ((val / measures[i]) >> 0).toString();
			if (res.length < 2) res = '0' + res;
			val %= measures[i];
			time.push(res);
		}

		let ms = val.toString();
		if (ms.length < 3) {
			for (let i = 0; i <= 3 - ms.length; i++) ms = '0' + ms;
		}

		return time.join(':') + ',' + ms;
	};
	/**
	 * Converts Array of objects created by this module to SubRip subtitles
	 *
	 * @param  {Array}  data
	 * @returns {string}      SubRip subtitles string
	 */
	const toVtt = function (data: Subtitle[]) {
		if (!(data instanceof Array)) {
			return '';
		}
		let res = '';

		for (let i = 0; i < data.length; i++) {
			const s = data[i];

			// @ts-ignore
			if (!isNaN(s.startTime) && !isNaN(s.endTime)) {
				// @ts-ignore
				s.startTime = msTime(parseInt(s.startTime, 10));
				// @ts-ignore
				s.endTime = msTime(parseInt(s.endTime, 10));
			}

			res += s.id + '\r\n';
			res += s.startTime + ' --> ' + s.endTime + '\r\n';
			res += s.text.replace('\n', '\r\n') + '\r\n\r\n';
		}

		return res;
	};

	const pItems: IItems = {
		fromVtt,
		toVtt,
	};

	const changeTimeFormat = function (time: any, format: any) {
		if (format === 'ms') {
			return timeMs(time);
		} else if (format === 's') {
			// @ts-ignore
			return timeMs(time) / 1000;
		} else {
			return time;
		}
	};

	const timeMs = function (val: any) {
		const regex = /(\d+):(\d{2}):(\d{2})[,.](\d{3})/;
		const parts = regex.exec(val);

		if (parts === null) {
			return 0;
		}

		for (let i = 1; i < 5; i++) {
			// @ts-ignore
			parts[i] = parseInt(parts[i], 10);
			// @ts-ignore
			if (isNaN(parts[i])) parts[i] = 0;
		}

		// hours + minutes + seconds + ms
		// @ts-ignore
		return parts[1] * 3600000 + parts[2] * 60000 + parts[3] * 1000 + parts[4];
	};

	return pItems;
})();

export default parser;
