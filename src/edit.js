/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	InspectorControls,
	URLInput,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * The block is rendered on the server (render.php), so the editor preview
 * below mirrors that output.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		prefixText,
		showStartingYear,
		startingYear,
		showSuffix,
		suffixText,
		linkUrl,
		linkText,
		linkTarget,
	} = attributes;

	// The site title, readable by any editor (unlike the settings endpoint).
	const siteTitle = useSelect(
		( select ) =>
			select( coreStore ).getEntityRecord( 'root', '__unstableBase' )
				?.name,
		[]
	);

	const currentYear = new Date().getFullYear().toString();

	const displayDate =
		showStartingYear && startingYear
			? startingYear + '–' + currentYear
			: currentYear;

	const afterText = showSuffix ? suffixText || siteTitle || '' : '';

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'copyright-date-block' ) }>
					<TextControl
						label={ __(
							'Text before the year',
							'copyright-date-block'
						) }
						help={ __(
							'Shown before the © symbol. Leave blank for none.',
							'copyright-date-block'
						) }
						placeholder={ __( 'Copyright', 'copyright-date-block' ) }
						value={ prefixText || '' }
						onChange={ ( value ) =>
							setAttributes( { prefixText: value } )
						}
					/>
					<ToggleControl
						checked={ !! showStartingYear }
						label={ __(
							'Show starting year',
							'copyright-date-block'
						) }
						onChange={ () =>
							setAttributes( {
								showStartingYear: ! showStartingYear,
							} )
						}
					/>
					{ showStartingYear && (
						<TextControl
							label={ __(
								'Starting year',
								'copyright-date-block'
							) }
							value={ startingYear || '' }
							onChange={ ( value ) =>
								setAttributes( { startingYear: value } )
							}
						/>
					) }
					<ToggleControl
						checked={ !! showSuffix }
						label={ __(
							'Show text after the year',
							'copyright-date-block'
						) }
						onChange={ () =>
							setAttributes( { showSuffix: ! showSuffix } )
						}
					/>
					{ showSuffix && (
						<TextControl
							label={ __(
								'Text after the year',
								'copyright-date-block'
							) }
							help={ __(
								'Leave blank to use the site title.',
								'copyright-date-block'
							) }
							placeholder={ siteTitle || '' }
							value={ suffixText || '' }
							onChange={ ( value ) =>
								setAttributes( { suffixText: value } )
							}
						/>
					) }
				</PanelBody>
				<PanelBody title={ __( 'Link', 'copyright-date-block' ) }>
					<URLInput
						label={ __( 'Link address', 'copyright-date-block' ) }
						value={ linkUrl || '' }
						onChange={ ( url, post ) =>
							setAttributes( {
								linkUrl: url,
								// Picking a page fills in its title if the link text is empty.
								...( post?.title && ! linkText
									? { linkText: post.title }
									: {} ),
							} )
						}
						__nextHasNoMarginBottom
					/>
					<p className="components-base-control__help">
						{ __(
							'Type a web address, or search for a page such as Privacy Policy. Leave blank for no link.',
							'copyright-date-block'
						) }
					</p>
					<TextControl
						label={ __( 'Link text', 'copyright-date-block' ) }
						help={ __(
							'Leave blank to show the address.',
							'copyright-date-block'
						) }
						placeholder={ __(
							'Privacy Policy',
							'copyright-date-block'
						) }
						value={ linkText || '' }
						onChange={ ( value ) =>
							setAttributes( { linkText: value } )
						}
					/>
					<SelectControl
						label={ __( 'Open link in', 'copyright-date-block' ) }
						value={ linkTarget || '_self' }
						options={ [
							{
								label: __( 'Same tab', 'copyright-date-block' ),
								value: '_self',
							},
							{
								label: __( 'New tab', 'copyright-date-block' ),
								value: '_blank',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { linkTarget: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				{ prefixText && `${ prefixText } ` }© { displayDate }
				{ afterText && ` ${ afterText }` }
				{ linkUrl && (
					<>
						{ ' ' }
						<span
							className="copyright-date-block__separator"
							aria-hidden="true"
						>
							&middot;
						</span>{ ' ' }
						<a
							href={ linkUrl }
							target={ linkTarget === '_blank' ? '_blank' : undefined }
							rel={
								linkTarget === '_blank'
									? 'noopener noreferrer'
									: undefined
							}
							onClick={ ( event ) => event.preventDefault() }
						>
							{ linkText || linkUrl }
						</a>
					</>
				) }
			</div>
		</>
	);
}
