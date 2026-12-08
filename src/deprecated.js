import { useBlockProps } from '@wordpress/block-editor';

/**
 * Earlier versions saved static HTML ("Copyright © 2026") in the post and only
 * fell back to render.php when the year changed. Since the block became fully
 * server-rendered, save() returns null. This entry lets blocks saved by those
 * versions load without a validation error; WordPress migrates them to the
 * current format the next time the post is saved.
 */
const v1 = {
	attributes: {
		fallbackCurrentYear: {
			type: 'string',
		},
		prefixText: {
			type: 'string',
			default: '',
		},
		showStartingYear: {
			type: 'boolean',
		},
		startingYear: {
			type: 'string',
		},
	},
	supports: {
		color: {
			background: false,
			text: true,
		},
		html: false,
		typography: {
			fontSize: true,
		},
	},
	// Drop the attribute the old static save needed; the new block doesn't use it.
	migrate( { fallbackCurrentYear, ...attributes } ) {
		return attributes;
	},
	save( { attributes } ) {
		const { fallbackCurrentYear, prefixText, showStartingYear, startingYear } =
			attributes;

		if ( ! fallbackCurrentYear ) {
			return null;
		}

		const displayDate =
			showStartingYear && startingYear
				? startingYear + '–' + fallbackCurrentYear
				: fallbackCurrentYear;

		return (
			<p { ...useBlockProps.save() }>
				{ prefixText && `${ prefixText } ` }© { displayDate }
			</p>
		);
	},
};

export default [ v1 ];
