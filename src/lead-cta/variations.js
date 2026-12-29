/**
 * Ready-made starting points for the most common agency offers.
 * Each variation pre-fills the eyebrow, trust line and inner blocks.
 */
import { __ } from '@wordpress/i18n';

const variations = [
	{
		name: 'consultation',
		title: __( 'CTA: Free consultation', 'kabdev-blocks' ),
		description: __(
			'Invite visitors to book a discovery call.',
			'kabdev-blocks'
		),
		icon: 'calendar-alt',
		scope: [ 'inserter' ],
		attributes: {
			eyebrow: __( 'Free 30-minute call', 'kabdev-blocks' ),
			trustText: __(
				'No commitment. We reply within one business day.',
				'kabdev-blocks'
			),
			layout: 'stacked',
		},
		innerBlocks: [
			[
				'core/heading',
				{
					level: 2,
					content: __(
						'Let’s talk about your next project',
						'kabdev-blocks'
					),
				},
			],
			[
				'core/paragraph',
				{
					content: __(
						'Tell us where you want to be in six months. We’ll map the fastest route there.',
						'kabdev-blocks'
					),
				},
			],
			[
				'core/buttons',
				{},
				[
					[
						'core/button',
						{ text: __( 'Book a free call', 'kabdev-blocks' ) },
					],
				],
			],
		],
	},
	{
		name: 'lead-magnet',
		title: __( 'CTA: Lead magnet download', 'kabdev-blocks' ),
		description: __(
			'Offer a guide or checklist in exchange for an email address.',
			'kabdev-blocks'
		),
		icon: 'download',
		scope: [ 'inserter' ],
		attributes: {
			eyebrow: __( 'Free checklist', 'kabdev-blocks' ),
			trustText: __(
				'Instant download. Unsubscribe any time.',
				'kabdev-blocks'
			),
			layout: 'split',
		},
		innerBlocks: [
			[
				'core/heading',
				{
					level: 2,
					content: __(
						'The 25-point website launch checklist',
						'kabdev-blocks'
					),
				},
			],
			[
				'core/list',
				{},
				[
					[
						'core/list-item',
						{
							content: __(
								'Speed and Core Web Vitals',
								'kabdev-blocks'
							),
						},
					],
					[
						'core/list-item',
						{
							content: __(
								'Forms, SMTP and tracking',
								'kabdev-blocks'
							),
						},
					],
					[
						'core/list-item',
						{
							content: __(
								'SEO and indexing basics',
								'kabdev-blocks'
							),
						},
					],
				],
			],
			[
				'core/buttons',
				{},
				[
					[
						'core/button',
						{
							text: __(
								'Send me the checklist',
								'kabdev-blocks'
							),
						},
					],
				],
			],
		],
	},
	{
		name: 'enrollment',
		title: __( 'CTA: Course enrollment', 'kabdev-blocks' ),
		description: __(
			'Promote a course, camp or training program.',
			'kabdev-blocks'
		),
		icon: 'welcome-learn-more',
		scope: [ 'inserter' ],
		attributes: {
			eyebrow: __( 'Enrollment open', 'kabdev-blocks' ),
			trustText: __( 'Limited seats per group.', 'kabdev-blocks' ),
			layout: 'stacked',
			contentAlign: 'center',
		},
		innerBlocks: [
			[
				'core/heading',
				{
					level: 2,
					textAlign: 'center',
					content: __(
						'Build real skills in eight weeks',
						'kabdev-blocks'
					),
				},
			],
			[
				'core/paragraph',
				{
					align: 'center',
					content: __(
						'Hands-on sessions, small groups and a certificate at the end.',
						'kabdev-blocks'
					),
				},
			],
			[
				'core/buttons',
				{ layout: { type: 'flex', justifyContent: 'center' } },
				[
					[
						'core/button',
						{ text: __( 'Reserve a seat', 'kabdev-blocks' ) },
					],
				],
			],
		],
	},
];

export default variations;
