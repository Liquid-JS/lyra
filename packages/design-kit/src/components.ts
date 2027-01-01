/**
 * How each captured component becomes symbols and styles in the design kit. A component's inputs are of two
 * kinds: those that change its layout make separate symbols (`symbol`, e.g. a size), the others only change colours
 * and so become styles a symbol's overrides choose (`style`, e.g. a status). `starter` is the combination the
 * symbols show when placed; the starter set is made at its symbol inputs.
 */

interface Named {
    tag: string
    classes: string[]
}

const named = (element: Named, selector: string) => selector === element.tag || element.classes.some((name) => selector === `.${name}`)

/**
 * Whether an element is one a spec's `sized` names, by its tag or one of its classes, or as a child of another, e.g.
 * `nb-layout-header > nav`, a header's bar, not a footer's.
 */
export const isSized = (element: Named, sized: ReadonlyArray<string> = [], parent?: Named) =>
    sized.some((entry) => {
        const [outer, inner] = entry.includes(' > ') ? entry.split(' > ') : [undefined, entry]
        return named(element, inner) && (outer === undefined || (!!parent && named(parent, outer)))
    })

/**
 * Whether a box is as tall as its minimum height, e.g. a button or a field, `control-<size>-height` tall whatever its
 * text: its height follows what sets that, as a size the styles set does.
 */
export const heldTall = (box: { tag: string, height: number, style: { minHeight?: string } }) =>
    box.tag[0] !== '#' && !!box.style.minHeight && Math.abs((parseFloat(box.style.minHeight) || 0) - box.height) < 0.5

export interface ComponentSpec {
    /** The component's name in the kits, e.g. `Alert`. */
    name: string
    /** The elements that are this component, where another component holds it, e.g. an input in a form field. */
    selector?: string
    /** A component whose styles this one uses where it looks the same, e.g. a textarea an input's. */
    sharesStyles?: string
    /** Components it holds that it draws in place with styles of its own, e.g. a button group's buttons. */
    inline?: string[]
    /** The viewport its specimen is captured in, if not the usual tall one, e.g. a layout's screen. */
    viewport?: { width: number, height: number }
    /** Query strings of the specimen's pages, each captured in turn, e.g. one per sidebar state. */
    variants?: string[]
    /** The viewport of each of those pages that needs one of its own, e.g. a phone's. */
    viewports?: Record<string, { width: number, height: number }>
    /** The page of the kit it's shown on, and its review board's name there. */
    page: string
    board: string
    /** The inputs that make separate symbols, with how each value reads in a symbol's name. */
    symbol: Record<string, (value: unknown) => string>
    /** The inputs that styles are chosen by, in the order they read in a style's name. */
    style: string[]
    /** How an input's value reads in a name, where it isn't the value itself, e.g. no status as `Plain`. */
    labels?: Record<string, Record<string, string>>
    starter: Record<string, unknown>
    /** Captured as a picture of how it shows, for rich content whose text flows in ways layers can't follow. */
    picture?: boolean
    /**
     * Stretches like the field it holds, e.g. a form field around an input: it takes its container's width, and the
     * part that holds the field the room its other parts leave.
     */
    stretches?: boolean
    /** A container for a design's own content, e.g. a layout's footer or a card's body: it resizes freely. */
    container?: boolean
    /**
     * A screen, whose blocks take the width they're given, as a page's do: its columns stretch their parts across and
     * their texts wrap at that width, e.g. an app's layout at a device's size.
     */
    fluid?: boolean
    /**
     * Parts that hold a design's own content, e.g. a layout's brand: each is a symbol of its own, `{name}/{part}`, placed
     * in the component's symbols, which a design swaps for its own symbol, e.g. its logo.
     */
    slots?: string[]
    /** Parts whose fill colour a design sets, e.g. a swatch's: their fill's colour is an override. */
    recolour?: string[]
    /**
     * Parts a design hides, e.g. a toggle's label, for one whose row names it: their visibility is an override, and the
     * room code leaves for them goes with them, e.g. a radio's room after its text.
     */
    hideable?: string[]
    /**
     * Hideable parts whose row's end padding code drops with them, e.g. a radio's room after its text: the part holds
     * that room, with what it follows, so hiding it takes the room away too.
     */
    endRoom?: string[]
    /**
     * Parts drawn hidden, which a design shows, e.g. an alert's title: as `hideable`, but hidden in the symbols, so a
     * design that doesn't show them is as it was without them.
     */
    optional?: string[]
    /**
     * Parts whose look a design chooses from the component's styles, e.g. a stepper's connectors, or whose text a design
     * sets in another typography, e.g. a table cell's: their style is an override.
     */
    restyle?: string[]
    /** Gives every element a part, and so a style, of its own, for content that repeats elements, e.g. markdown. */
    uniqueParts?: boolean
    /**
     * Parts whose texts wrap in the room the component gives them, as code wraps a longer text: they take the room their
     * row leaves, and their texts its width, e.g. a toast's content.
     */
    wraps?: string[]
    /**
     * Where another component holds this one, the inputs its classes say, its own or those of the container `from`
     * selects: the first of `classes` it has, else that of the first of `matches` it matches, e.g. `:last-child` for
     * a menu's last item, else that of the first of `has` it holds, else `otherwise`, e.g. a calendar cell's state or
     * a tab's content; or how many elements in it `count` selects, e.g. a tabset's tabs.
     */
    refInputs?: Record<string, { from?: string, classes?: Record<string, string>, matches?: Record<string, string>, has?: Record<string, string>, otherwise?: string, count?: string }>
    /**
     * Parts whose texts wrap at the width they're drawn at, e.g. a chat message's bubble, which code wraps at a largest
     * width a design tool can't hold: a longer text grows down rather than out of its part, which can be made wider.
     */
    wrapsAsDrawn?: string[]
    /**
     * The part that takes the height the component is given, at any depth, with the frames around it, e.g. a chat's
     * messages, which scroll in code, or a layout's column, which grows with a longer screen.
     */
    scrolls?: string
    /**
     * As `scrolls`, the part that takes the height the component is given, but only in the symbols that have it, e.g. a
     * field's textarea, which a field with an input hasn't.
     */
    takesHeight?: string
    /**
     * Parts that take the room their row leaves, at any depth, with the frames around them and what they hold, e.g. an
     * audio player's position, which lengthens as the player is drawn wider.
     */
    grows?: string[]
    /** Parts as wide as a share of their parent, which scale with it, e.g. a progress bar's value. */
    relative?: string[]
    /**
     * Elements whose size the theme sets though the layout places them, by their tags or classes, e.g. a progress bar's
     * track, as tall as `progress-bar-medium-height`, or as a child of another, `nb-layout-header > nav`: their sizes
     * follow the theme as those placed on their own do.
     */
    sized?: string[]
    /**
     * Names the kit had before, of its symbols, styles and parts, by their names now, e.g. `Tab/Selected` for
     * `Tab/Active`: the build renames them in place, so designs that use them stay linked and keep their overrides.
     */
    renamed?: Record<string, string>
    /** Parts that keep their place at a share of their parent's width as it scales, e.g. a slider's thumb. */
    floats?: string[]
    /** Rows whose parts share their width alike, as it's drawn narrower or wider, e.g. a calendar's weeks. */
    shares?: string[]
    /**
     * Rows that wrap their parts onto lines of their own, by part, e.g. a closable alert's text and its actions under it:
     * drawn as columns, each line across them, as a design tool's stack doesn't wrap.
     */
    lines?: string[]
    /**
     * Rows of symbols as tall as their content, which the row stretches across it, e.g. a bar's tabs: drawn at the
     * symbols' own height, so the row grows with them, as in the browser, when a theme makes them taller.
     */
    ownHeights?: string[]
    /**
     * Overlays, by their layers' names, that hang from another part, e.g. a site's open menu from its menu button: they
     * keep their offset from it as the theme lays the symbol out again, e.g. in a taller header.
     */
    hangs?: Record<string, string>

    /** Where another component holds this one, its texts in order are the instance's, e.g. a step's number and label. */
    refTexts?: boolean
    /** The part whose styles have the component's own name, if not the root, e.g. a select's button. */
    main?: string
    /**
     * What a captured element's layer is called, by its tag (or `::before`, `#text`) or a class (`.name`); the root's
     * is `root`.
     */
    parts?: Record<string, string>
    /** How it's written in code, where that isn't its Angular class's inputs of the kit inputs' names. */
    code?: {
        /** Its Angular class, if not `Nb{Name}Component` or `Nb{Name}Directive`. */
        class?: string
        /** How a kit input is set in code, where it isn't the class's input of that name, by the kit input. */
        inputs?: Record<string, string>
        /** What the kit's drawings take for granted that code does otherwise, unless it's set, e.g. a badge's place. */
        notes?: string[]
        /** What a part a design shows is in code, by its layer's name, e.g. an alert's `Title Text`, `<nb-alert-title>`. */
        parts?: Record<string, string>
    }
}

/** A value as it reads in a name, e.g. `medium` → `Medium`. */
const size = (value: unknown) => title(String(value))
const title = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)

/** What a table's cells drawn on the page, not on a card as the kit draws them, take in code. */
/** A table cell's place in its row, which pads it: none for a cell across the row, e.g. one that's loading. */
const cellPlace = (value: unknown) => (value === undefined ? '' : title(String(value)))
const CELL_PLACE_INPUT = 'Its place in the row, which pads it: the `first` and `last` columns\' cells pad their outer side by `table-card-edge-padding`, or `table-edge-padding` outside a card, and every other side by `table-cell-padding`. A row of cells you stack is a row of the table, its cells in their places.'

const PAGE_TABLE_NOTE = 'Cells drawn straight on the page, not on a card, are a table outside an `<nb-card>`, which code draws on its own: the kit\'s cells are a table placed directly in a card, which has the card\'s fill under them and its dividers between the rows. For cells over the page, set the table\'s `--table-header-background-color`, `--table-row-background-color`, `--table-row-even-background-color` and `--table-row-hover-background-color`, e.g. to `transparent`, and give it `rules="rows"`; its outer cells then start their text at `table-edge-padding`, not `table-card-edge-padding`.'

export const COMPONENTS: Record<string, ComponentSpec> = {
    'button': {
        name: 'Button',
        code: { inputs: { icon: 'An `<nb-icon>` before the text (`start`) or after it (`end`).' }, notes: ['A ghost button whose label lines up with the content beside it, e.g. at a card\'s edge, is `edge="start"` or `edge="end"`: its box reaches past by its inset. At a phone page\'s own edge, 1rem from the window, a medium or larger one would reach past the window: make it small there, or leave `edge` off.', 'An outline or ghost button is see-through, e.g. `button-outline-basic-background-color` a transparent basic: over a picture or a map it shows what\'s under it, where a `filled` one, or a `control` one on a dark picture, doesn\'t. The theme\'s outline background sets every outline button\'s, e.g. `var(--background-basic-color-1)`; a backing drawn under one is the app\'s own CSS.', 'In the light themes, a filled basic button has the page\'s own colour, `color-basic-default` as `layout-background-color`: on a card it shows, but directly on the page only its label or icon does, and the design check lists it as Not seen. There, make it outline or give it another status, or set `--button-filled-basic-background-color` where it sits.'] },
        selector: '[nbButton]',
        refInputs: { fullWidth: { classes: { 'full-width': 'true' }, otherwise: 'false' } },
        page: 'Buttons',
        board: 'Buttons',
        // An icon before or after the text moves it, and a full-width button takes its container's width.
        symbol: { size, shape: size, icon: (value) => (value === 'none' ? '' : `Icon ${title(String(value))}`), fullWidth: (value) => (value === true || value === 'true' ? 'Full Width' : '') },
        style: ['appearance', 'status', 'state'],
        starter: { size: 'medium', shape: 'rectangle', icon: 'none', fullWidth: false, appearance: 'filled', status: 'primary', state: 'default' },
        parts: { '#text': 'Label', 'nb-icon': 'Icon' }
    },
    'icon-button': {
        name: 'Icon Button',
        code: { class: 'NbButtonComponent' },
        selector: '[nbButton]',
        sharesStyles: 'button',
        page: 'Buttons',
        board: 'Icon buttons',
        symbol: { size, shape: size },
        style: ['appearance', 'status', 'state'],
        starter: { size: 'medium', shape: 'rectangle', appearance: 'filled', status: 'primary', state: 'default' },
        parts: { 'nb-icon': 'Icon' }
    },
    'input': {
        name: 'Input',
        code: { class: 'NbInputDirective', inputs: { size: '`fieldSize`.', content: 'The `placeholder` shows until the field has a value.' } },
        selector: 'input[nbInput]',
        page: 'Form controls',
        board: 'Inputs',
        symbol: { size, shape: size },
        style: ['status', 'state', 'content'],
        starter: { size: 'medium', shape: 'rectangle', status: 'basic', state: 'default', content: 'placeholder' }
    },
    'checkbox': {
        name: 'Checkbox',
        code: {
            inputs: { value: '`checked`, or `indeterminate`.' },
            notes: [
                'A checkbox drawn as a row with content of its own at the row\'s end, e.g. a price, is `fullWidth`, holding that content: it spans the row, its text the room beside the box.',
                'On a dark or coloured surface, e.g. a card in `Background/Alternative` or a band in a status colour, its `Control` starters draw it and its label light: `status="control"`, without overriding the label\'s colour.'
            ]
        },
        selector: 'nb-checkbox',
        page: 'Form controls',
        board: 'Checkboxes',
        // Its mark shows only when checked or indeterminate.
        symbol: { size, value: (value) => (value === 'unchecked' ? '' : title(String(value))) },
        style: ['status', 'state', 'value'],
        starter: { size: 'medium', status: 'basic', state: 'default', value: 'unchecked' },
        main: 'Box',
        // The box and its mark, `checkbox-<size>-width` and -height and a share of them.
        sized: ['.custom-checkbox', '.custom-checkbox-icon'],
        parts: { 'root': 'Checkbox', '.checkbox-label': 'Row', '.custom-checkbox': 'Box', '.custom-checkbox-icon': 'Mark', '.text': 'Label' },
        // Without its text, e.g. a checkbox at a row's end, as code draws one with an empty label.
        hideable: ['Label']
    },
    'radio': {
        name: 'Radio',
        code: {
            inputs: { value: 'Whether it is `checked`: the group\'s value is its `value`.' },
            notes: ['A `basic` radio is primary once checked, as `Radio/…/Basic/…/Checked` is drawn: a group whose checked radio is drawn `Primary` and the others `Basic` is `basic` throughout, its `status` on `nb-radio-group`; one radio drawn in another status, e.g. a highlighted option, has its own `status`, which wins over the group\'s.', 'A radio drawn as a row with content of its own at the row\'s end, e.g. a time, is `fullWidth`, holding that content: it spans the row, its text the room beside the circle.', 'On a dark or coloured surface, e.g. a card in `Background/Alternative` or a band in a status colour, its `Control` starters draw it and its label light: `status="control"`, without overriding the label\'s colour.']
        },
        selector: 'nb-radio',
        page: 'Form controls',
        board: 'Radios',
        symbol: { size },
        style: ['status', 'state', 'value'],
        starter: { size: 'medium', status: 'basic', state: 'default', value: 'unchecked' },
        main: 'Circle',
        // The circle and its dot, `radio-<size>-width` and -height and `radio-<size>-inner-circle-*`.
        sized: ['.outer-circle', '.inner-circle'],
        parts: { 'root': 'Radio', 'label': 'Row', '.outer-circle': 'Circle', '.inner-circle': 'Dot', '.text': 'Label' },
        hideable: ['Label'],
        // Code drops `radio-label-end-padding` with the text.
        endRoom: ['Label']
    },
    'toggle': {
        name: 'Toggle',
        code: { inputs: { value: '`checked` (`on`).' }, notes: ['On a dark or coloured surface, e.g. a card in `Background/Alternative` or a band in a status colour, its `Control` starters draw it and its label light: `status="control"`, without overriding the label\'s colour.'] },
        selector: 'nb-toggle',
        page: 'Form controls',
        board: 'Toggles',
        // The knob moves, and the check shows, when it's on.
        symbol: { size, value: (value) => title(String(value)) },
        style: ['status', 'state', 'value'],
        starter: { size: 'medium', status: 'basic', state: 'default', value: 'off' },
        main: 'Track',
        // The track and its knob, `toggle-<size>-width` and -height and the knob's size.
        sized: ['.toggle', '.toggle-switcher'],
        parts: { 'root': 'Toggle', '.toggle-label': 'Row', '.toggle': 'Track', '.toggle-switcher': 'Knob', 'nb-icon': 'Check', '.text': 'Label' },
        hideable: ['Label']
    },
    // A day of a calendar, in each state, for designs to show the days they need: today, selected, a range.
    'calendar-cell': {
        name: 'Calendar Cell',
        code: {
            class: 'NbCalendarComponent',
            notes: ['A day of an `<nb-calendar>` or `<nb-calendar-range>`, which the calendar draws: its state comes from the calendar\'s value, `min`, `max`, `filter` and today.'],
            inputs: {
                kind: 'A cell of an `<nb-calendar-range>` (`range`) or an `<nb-calendar>`.',
                size: 'The calendar\'s `size`.',
                state: 'The calendar\'s value: its `date` (`selected`) or `range` (`range start`, `in range`, `range end`), with today from `NbDateService.today()`, days outside `min`, `max` or `filter` disabled, and the days of the months around it (`other month`).',
                marked: 'The calendar\'s `marked` returns `true` for the day, e.g. one with an event; its `markedLabel` says what a mark means.'
            }
        },
        selector: 'nb-calendar-day-cell, nb-calendar-range-day-cell',
        page: 'Form controls',
        board: 'Calendar cells',
        symbol: { kind: size, size, state: (value) => String(value).split(' ').map(title).join(' '), marked: (value) => (value === true || value === 'true' ? 'Marked' : '') },
        style: [],
        starter: { kind: 'single', size: 'medium', state: 'default', marked: false },
        refInputs: {
            kind: { classes: { 'range-cell': 'range' }, otherwise: 'single' },
            size: { classes: { 'size-large': 'large' }, otherwise: 'medium' },
            marked: { classes: { marked: 'true' }, otherwise: 'false' },
            state: {
                classes: { 'start': 'range start', 'end': 'range end', 'in-range': 'in range', 'selected': 'selected', 'today': 'today', 'disabled': 'disabled', 'bounding-month': 'other month' },
                otherwise: 'default'
            }
        },
        refTexts: true,
        parts: { 'root': 'Cell', '.cell-content': 'Content' }
    },
    'calendar': {
        name: 'Calendar',
        code: {
            inputs: { kind: '`range` is `<nb-calendar-range>`.', view: '`startView`.', rows: 'A month whose days take six weeks (`6 Weeks`) or four (`4 Weeks`), e.g. a February that starts on the week\'s first day, as code shows by itself, with no input for it; `setCalendarMonth` picks the symbol a month takes.' },
            notes: ['A calendar is as wide as `calendar-width`, a large one `calendar-large-width`, or narrower where it has less room, whatever room it has more; one drawn wider sets its size\'s variable on it, e.g. `--calendar-large-width` for `size="large"`.', 'A calendar is a form control: `formControl`, `ngModel` or `formField` gives it its selected date or range, as a form sets and restores it.', 'Its weeks start on the locale\'s first day, Sunday in `en-US`: one drawn from Monday, as its weekday names show, is `[firstDayOfWeek]="1"`, which keeps the app\'s locale and its date formats.']
        },
        page: 'Form controls',
        board: 'Calendars',
        // A month that takes six weeks, e.g. May 2026, or four, e.g. February 2026, as code shows it.
        symbol: { kind: size, size, view: size, rows: (value) => (Number(value) === 5 ? '' : `${String(value)} Weeks`) },
        style: [],
        // A calendar drawn narrower shares its width among its days, as code's cells shrink.
        shares: ['Picker Row', 'Days Names'],
        starter: { kind: 'single', size: 'medium', view: 'date' },
        // The most particular of a cell's states first: its part is the first that matches.
        parts: {
            'root': 'Calendar',
            'nb-card': 'Card',
            '.calendar-navigation': 'Header',
            '.start': 'Range Start Cell',
            '.end': 'Range End Cell',
            '.in-range': 'In Range Cell',
            '.selected': 'Selected Cell',
            '.today': 'Today Cell',
            '.disabled': 'Disabled Cell',
            '.bounding-month': 'Other Month Cell',
            '.day-cell': 'Day Cell',
            '.month-cell': 'Month Cell',
            '.year-cell': 'Year Cell',
            '.cell-content': '{parent} Content'
        }
    },
    'picker': {
        name: 'Picker',
        code: { class: 'NbDatepickerComponent', inputs: { kind: 'An `nbInput` opening `<nb-datepicker>`, `<nb-rangepicker>` or `<nb-date-timepicker>` through `[nbDatepicker]`, or `<nb-timepicker>` through `[nbTimepicker]`. Closed, a picker is its input: the kit\'s Input.' } },
        page: 'Form controls',
        board: 'Pickers',
        symbol: { kind: (value) => String(value).split('-').map(title).join(' ') },
        style: [],
        starter: { kind: 'date' },
        parts: {
            'root': 'Picker',
            'nb-datepicker-container': 'Popover',
            '.nb-timepicker-container': 'Time Panel',
            '.start': 'Range Start Cell',
            '.end': 'Range End Cell',
            '.in-range': 'In Range Cell',
            '.selected': 'Selected Cell',
            '.today': 'Today Cell',
            '.disabled': 'Disabled Cell',
            '.bounding-month': 'Other Month Cell',
            '.day-cell': 'Day Cell',
            '.cell-content': '{parent} Content'
        }
    },
    'color-picker': {
        name: 'Color Picker',
        selector: 'nb-color-picker',
        page: 'Form controls',
        board: 'Color pickers',
        // Open, its dialog shows under it.
        symbol: { size, state: (value) => (value === 'open' ? 'Open' : '') },
        style: ['status', 'state'],
        starter: { size: 'medium', status: 'basic', state: 'default' },
        parts: { 'root': 'Color Picker', '.swatch': 'Swatch', 'nb-color-picker-dialog': 'Dialog' }
    },
    'phone-input': {
        name: 'Phone Input',
        code: {
            notes: [
                'The flag is the number\'s country\'s, from its calling code or the input\'s `country`, e.g. `country="GB"`: its `Flag` layer takes another country\'s symbol, e.g. `Flag/GB`, as the number the design shows has.',
                'The field shows a number of a known country in that country\'s own format, without its calling code, which the flag stands for, e.g. 55 1234 5678 with Mexico\'s flag for +52 55 1234 5678: draw it so.',
                'Code checks the number, so a sample number must be one its country gives out, e.g. +44 7400 123456: one set aside for films, e.g. 07700 900xxx in the UK, is refused as invalid, and some UK-looking numbers are another country\'s, e.g. 07911 123456, Guernsey\'s.'
            ]
        },
        selector: 'nb-phone-input',
        page: 'Form controls',
        board: 'Phone inputs',
        // As wide as it's drawn, as an input is: its number's field takes the room its country leaves.
        grows: ['Input'],
        symbol: { size },
        style: ['status', 'state'],
        starter: { size: 'medium', status: 'basic', state: 'default' },
        parts: { 'root': 'Phone Input', '.nb-phone-input-country': 'Country', 'nxt-flag': 'Flag' }
    },
    'swatch': {
        name: 'Swatch',
        code: {
            class: 'NbSwatchComponent',
            inputs: {
                size: 'The `nb-swatch-group`\'s `size`.',
                shape: 'The `nb-swatch-group`\'s `shape`.',
                fill: '`color`, one CSS colour; `split`, `[color]` with two, the first top left; `picture`, `image`, a picture\'s address.',
                state: '`selected` is the swatch the group\'s value chooses; `hover` and `focus` come with interaction; `disabled` is `disabled`, the swatch\'s or the group\'s.'
            },
            notes: [
                'Swatches are an `<nb-swatch-group>`\'s, side by side `swatch-gap` apart; its `multiple` lets any number be chosen, e.g. for a filter, and its value is the chosen swatches\' `value`s, which a form sets and restores.',
                'Each swatch needs a `label`, its name for assistive technologies and its tooltip: write the colour\'s or pattern\'s name.',
                'A group\'s `max` shows that many swatches and a button with how many more, e.g. +3, which shows the others.',
                'Swatches are choices: a colour or picture that\'s only shown, e.g. beside an item\'s name, is an image or a block in code, not a swatch.'
            ]
        },
        selector: 'nb-swatch',
        page: 'Form controls',
        board: 'Swatches',
        // A second colour or a picture adds a layer, as does the strike across an unavailable option.
        symbol: { size, shape: size, fill: (value) => (value === 'split' ? 'Split' : value === 'picture' ? 'Picture' : ''), unavailable: (value) => (value ? 'Unavailable' : '') },
        style: ['state'],
        starter: { size: 'medium', shape: 'round', fill: 'color', unavailable: false, state: 'default' },
        recolour: ['Fill', 'Second'],
        parts: { 'root': 'Swatch', '.swatch': 'Ring', '.swatch-fill': 'Fill', '.kit-second': 'Second', '.kit-edge': 'Edge', '::after': 'Strike' }
    },
    'select': {
        name: 'Select',
        code: {
            inputs: { content: 'The `placeholder` shows until an option is selected.' },
            notes: ['A select is at least as wide as `--select-{size}-width`, an input\'s width: one drawn narrower takes that variable, e.g. `--select-medium-width: 100%` with the width it\'s drawn at.', 'In the light themes, a filled basic select has the page\'s own colour, `color-basic-default` as `layout-background-color`: on a card it shows, but directly on the page only its value does, and the design check lists it as Not seen. There, keep it outline or give it another status, or set `--select-filled-basic-background-color` where it sits.']
        },
        selector: 'nb-select',
        page: 'Form controls',
        board: 'Selects',
        // Open, it shows its option list under it.
        symbol: { size, shape: size, state: (value) => (value === 'open' ? 'Open' : '') },
        style: ['appearance', 'status', 'state', 'content'],
        starter: { size: 'medium', shape: 'rectangle', appearance: 'outline', status: 'basic', state: 'default', content: 'placeholder' },
        main: 'Body',
        parts: {
            'root': 'Select',
            '.select-button': 'Body',
            'nb-icon': 'Chevron',
            'nb-option-list': 'Options',
            '.option-list': 'List',
            '.selected': 'Selected Option',
            '.kit-disabled': 'Disabled Option',
            'nb-option': 'Option'
        }
    },
    'textarea': {
        name: 'Textarea',
        code: {
            class: 'NbInputDirective',
            inputs: { size: '`fieldSize`.', content: 'The `placeholder` shows until the field has a value.' },
            notes: ['A textarea drawn as tall as its text is `nbAutosize`, which grows with its value from its `rows` (or `minRows`) up to `maxRows`; one drawn taller than its text keeps its `rows` and scrolls a longer value.']
        },
        selector: 'textarea[nbInput]',
        sharesStyles: 'input',
        page: 'Form controls',
        board: 'Textareas',
        wraps: ['Text'],
        // Drawn taller, it shows more of its text.
        scrolls: 'Text',
        symbol: { size, shape: size },
        style: ['status', 'state', 'content'],
        starter: { size: 'medium', shape: 'rectangle', status: 'basic', state: 'default', content: 'placeholder' }
    },
    'form-field': {
        name: 'Form Field',
        code: {
            inputs: {
                size: 'The `nbInput`\'s `fieldSize`.',
                status: 'The `nbInput`\'s `status`.',
                addons: 'Elements with `nbPrefix` before the `nbInput`, `nbSuffix` after it: the icons are samples, e.g. a search field\'s, whose `Icon` a design sets, e.g. `email-outline` for an email.',
                content: 'The `placeholder` shows until the field has a value.'
            }
        },
        page: 'Form controls',
        board: 'Form fields',
        symbol: { size, addons: (value) => (value === 'both' ? 'Prefix and Suffix' : title(String(value))) },
        style: ['status', 'state', 'content'],
        starter: { size: 'medium', addons: 'prefix', status: 'basic', state: 'default', content: 'placeholder' },
        stretches: true,
        parts: { '.nb-form-field-prefix-*': 'Prefix', '.nb-form-field-suffix-*': 'Suffix', '.nb-form-control-container': 'Control' }
    },
    'field': {
        name: 'Field',
        code: {
            class: 'NbInputDirective',
            inputs: {
                control: 'An `input[nbInput]` or a `textarea[nbInput]`; another control, e.g. a select, takes the input\'s place.',
                size: 'The `nbInput`\'s `fieldSize`.',
                required: 'Whether the label shows the required marker: a required control\'s `label[nbLabel]` shows it. A design that draws every field without it, though they\'re needed, is `provideNbValidation({ requiredMarker: false })`, with the controls still `required`.',
                message: '`<nb-validation-errors>` shows its content as the hint, and the errors once the control is touched and invalid; `Plain`, with no hint, is one without content, which takes no room until an error shows.'
            },
            notes: [
                'Its label is above the control, `label-margin` from it, as `label[nbLabel]` is in code; a label beside its control, e.g. in a horizontal form, is the form\'s own CSS.',
                'In code: `<label nbLabel [for]="email">Email</label>`, `<input nbInput formControlName="email" nbValidation #email="nbValidation" />` and `<nb-validation-errors [for]="email">` with the hint as its content. `for` takes the control\'s `nbValidation`, not an id (`<label nbLabel for="email">` doesn\'t compile), and a required control gets the label\'s marker. The template imports `NbLabelComponent`, `NbValidationDirective` and `NbValidationErrorsComponent`; without them a label is plain.'
            ]
        },
        page: 'Form controls',
        board: 'Fields',
        // A textarea is taller than an input, so the field around it is too.
        symbol: {
            size,
            required: (value) => (value ? 'Required' : 'Optional'),
            message: (value) => (value === 'error' ? 'Error' : value === 'none' ? 'Plain' : 'Hint'),
            control: (value) => (value === 'textarea' ? 'Textarea' : '')
        },
        style: ['state'],
        starter: { size: 'medium', control: 'input', required: false, message: 'hint', state: 'default' },
        // A field with a textarea drawn taller has a taller textarea.
        takesHeight: 'Textarea',
        parts: {
            '.label': 'Label',
            '.label-required': 'Required',
            'nb-validation-errors': 'Validation',
            '.validation-errors': 'Errors',
            '.validation-error': 'Error',
            '.validation-helper': 'Hint',
            '.validation-text': 'Message'
        }
    },
    // A search: a field in place, or the strip a bar opens under the layout's header, whose button is an icon button.
    'search': {
        name: 'Search',
        code: {
            class: 'NbSearchComponent',
            inputs: {
                type: '`field` is a search field in place, always there; `bar` is the strip that `nb-search type="bar"` opens under the layout\'s header, with the field, as its button, a ghost `Icon Button` with `search-outline` in the header, opens and closes it.',
                device: 'Not an input: `phone` is a bar on a phone, narrower than its field\'s `search-bar-max-width` and its padding, whose field takes the room the padding leaves.'
            },
            notes: [
                'Its placeholder is the `placeholder` input, `Search...` unless set; what a search projects, e.g. its results, shows under a field while it\'s in use.',
                'A bar is as wide as the layout\'s header, its field centred, at most `search-bar-max-width` wide, padded by `search-bar-padding`: `Search/Bar` keeps its field that wide in the middle as it\'s drawn wider, and `Search/Bar/Phone`\'s field takes the room the padding leaves. A bar pushes the page down while it\'s open.'
            ]
        },
        page: 'Form controls',
        board: 'Searches',
        // The bar is as wide as the layout's header, as the layouts' are drawn, and at a phone's width, where its field
        // takes the width, as a resized symbol's can't.
        viewport: { width: 1280, height: 800 },
        variants: ['device=laptop', 'device=phone'],
        viewports: { 'device=phone': { width: 390, height: 844 } },
        symbol: { type: size, device: (value) => (value === 'phone' ? 'Phone' : '') },
        style: [],
        starter: { type: 'field', device: 'laptop' },
        stretches: true,
        // A laptop's bar's field stays in the middle of the bar as it's drawn wider.
        floats: ['Form Field'],
        // A form field's parts, named as the Form Field symbols' are.
        parts: {
            'root': 'Search',
            '.search-field': 'Field',
            '.nb-search-bar-content': 'Content',
            'nb-form-field': 'Form Field',
            '.nb-form-field-prefix-*': 'Prefix',
            '.nb-form-control-container': 'Control'
        }
    },
    'alert': {
        name: 'Alert',
        code: {
            parts: { 'Icon': 'its `icon`, e.g. `icon="info-outline"`', 'Title Text': '`<nb-alert-title>`', 'Actions': '`<nb-alert-actions>`, holding its buttons' },
            notes: ['`Alert/Auto/…`, as tall as its text, as the starters are, is one without a `size`; a `size` gives it a fixed height, e.g. `alert-medium-height`, as `Alert/Medium/…` is drawn.']
        },
        page: 'Feedback',
        board: 'Alerts',
        // Outline alerts have a border the filled ones don't, which moves their content.
        // Without a size, `Auto`, as tall as its text, which wraps at the width it's drawn at.
        symbol: { size: (value) => (value ? size(value) : 'Auto'), appearance: size, closable: (value) => (value ? 'Closable' : 'Plain') },
        style: ['appearance', 'status'],
        // As code's default, without a size: as tall as its text.
        starter: { size: '', closable: false, appearance: 'filled', status: 'primary' },
        wraps: ['Text'],
        // A closable alert's actions on a line of their own, under its text.
        lines: ['Body'],
        // Its icon, `nb-alert-title` and `nb-alert-actions`, drawn hidden, for a design to show.
        optional: ['Icon', 'Title Text', 'Actions']
    },
    'badge': {
        name: 'Badge',
        code: { notes: ['The kit draws a badge where it is, as `position="inline"` places it; without a `position`, a badge sits at its container\'s top right corner.'] },
        page: 'Feedback',
        board: 'Badges',
        // A menu item's badge is a badge of the kit, which a design swaps for another status; elsewhere a badge is drawn
        // in place, its components' `inline`.
        selector: 'nb-badge',
        refInputs: { dotMode: { classes: { 'dot-mode': 'true' }, otherwise: 'false' } },
        refTexts: true,
        symbol: { dotMode: (value) => (value === true || value === 'true' ? 'Dot' : 'Text') },
        style: ['status'],
        starter: { dotMode: false, status: 'primary' }
    },
    'card': {
        name: 'Card',
        code: { notes: ['A picture at its top or bottom, reaching its edges, is `nbCardMedia` on the `<img>`, or on a wrapper holding the picture and what goes over it, e.g. a tag in its corner, which it clips to the card\'s corners.', 'Its first and last children\'s outer corners take its radius inside its border, e.g. an image filling its top; a child with corners of its own goes in a wrapper. A frame composed with a card\'s style takes the card\'s corners, `card-border-radius`, from the theme.', 'A floating card\'s shadow, `card-floating-shadow`, is the theme\'s `shadow` unless the theme sets it apart.'] },
        page: 'Content',
        board: 'Cards',
        // A status header covers the card's border, which moves the content.
        symbol: { status: (value) => (value ? 'Status' : 'Plain'), accent: (value) => (value ? 'Accent' : 'Plain') },
        style: ['appearance', 'status', 'accent'],
        labels: { status: { '': 'Plain' }, accent: { '': 'None' } },
        starter: { accent: '', appearance: 'outline', status: '' },
        parts: { 'root': 'Container', 'nb-card-header': 'Header', 'nb-card-body': 'Body', 'nb-card-footer': 'Footer', '::before': 'Accent' }
    },
    // A card's parts, stacked in a frame with a card's style, e.g. Card/Outline/Plain, around a design's own content.
    'card-header': {
        name: 'Card Header',
        code: { class: 'NbCardHeaderComponent', inputs: { status: 'The `status` of the `<nb-card>` it\'s in.' } },
        page: 'Content',
        board: 'Card headers',
        // A status header covers the card's border, which moves its content; a plain one has a divider below instead.
        symbol: { status: (value) => (value === 'none' ? 'Divided' : 'Status') },
        style: ['status'],
        labels: { status: { none: 'Plain' } },
        starter: { status: 'none' },
        parts: { root: 'Header' }
    },
    'card-media': {
        name: 'Card Media',
        code: {
            class: 'NbCardMediaDirective',
            notes: [
                'A picture at a card\'s top, `nbCardMedia` on its `<img>`, or at its bottom, `nbCardMedia="bottom"`: it reaches the card\'s edges, over its border, and takes its corners. Its picture is an override, e.g. a product photo, which covers the media whatever its size, cropped, as code\'s `object-fit: cover` does.',
                'What goes over the picture, e.g. a tag in its corner or a caption, is the design\'s own layers over it; in code, `nbCardMedia` goes on a wrapper that holds the picture and them, placed with the app\'s CSS.', 'Media drawn inside the card\'s border, which frames it, is `nbCardMedia inset`.'
            ]
        },
        page: 'Content',
        board: 'Card media',
        symbol: {},
        style: [],
        container: true,
        starter: {},
        parts: { root: 'Media' }
    },
    'card-body': {
        name: 'Card Body',
        page: 'Content',
        board: 'Card bodies',
        symbol: {},
        style: [],
        container: true,
        starter: {},
        parts: { root: 'Body' }
    },
    'card-footer': {
        name: 'Card Footer',
        page: 'Content',
        board: 'Card footers',
        symbol: {},
        style: [],
        container: true,
        starter: {},
        parts: { root: 'Footer' }
    },
    'tag': {
        name: 'Tag',
        code: { notes: ['Tags side by side are an `<nb-tag-list>`\'s, which wraps them onto more lines; with `wrap="false"` they stay on one line that scrolls sideways, e.g. a phone\'s filters.', 'In the light themes, a filled basic tag has the page\'s own colour, `color-basic-default` as `layout-background-color`: on a card it shows, but directly on the page only its label does, and the design check lists it as Not seen. There, make it outline or give it another status, or set `--tag-filled-basic-background-color` where it sits.'] },
        selector: 'nb-tag',
        page: 'Form controls',
        board: 'Tags',
        // Inside another component, e.g. at a list item's end, it's an instance of its symbol, which a design swaps.
        refInputs: { removable: { has: { '.nb-tag-remove': 'true' }, otherwise: 'false' } },
        // Its text where another component holds it, e.g. a table cell's status.
        refTexts: true,
        symbol: { size, removable: (value) => (value === true || value === 'true' ? 'Removable' : 'Plain') },
        style: ['appearance', 'status', 'state'],
        starter: { size: 'medium', removable: false, appearance: 'filled', status: 'primary', state: 'default' },
        parts: { 'span': 'Label', '.nb-tag-remove': 'Remove' }
    },
    'button-group': {
        name: 'Button Group',
        page: 'Buttons',
        board: 'Button groups',
        // Its buttons join up and press, unlike the kit's. A full-width group takes its container's width, its toggles
        // sharing it.
        inline: ['button', 'icon-button'],
        symbol: { size, shape: size, fullWidth: (value) => (value === true || value === 'true' ? 'Full Width' : '') },
        style: ['appearance', 'status', 'disabled'],
        labels: { disabled: { true: 'Disabled', false: 'Default' } },
        starter: { size: 'medium', shape: 'rectangle', fullWidth: false, appearance: 'filled', status: 'primary', disabled: false },
        parts: { '.kit-pressed': 'Pressed Toggle', 'button': 'Toggle' }
    },
    // A button group's toggle, for a design to set as many side by side as it needs: the first and last have the
    // group's outer corners, and those between none.
    'button-group-toggle': {
        name: 'Button Group Toggle',
        code: {
            class: 'NbButtonToggleDirective',
            inputs: {
                position: 'Its place in the group: toggles set side by side, touching, are an `<nb-button-group>` with a `<button nbButtonToggle>` for each, in their order, the first and last with the group\'s outer corners.',
                size: 'The group\'s `size`, which its toggles take.',
                shape: 'The group\'s `shape`, which its toggles take.',
                appearance: 'The group\'s `appearance`, which its toggles take.',
                status: 'The group\'s `status`, which its toggles take.',
                disabled: 'The group\'s `disabled`, or the toggle\'s own.',
                fullWidth: 'The group\'s `fullWidth`: toggles set side by side across a row share its width equally.'
            },
            notes: ['More than one toggle pressed is a group with `multiple`; one alone, the chosen one, is the group without it.']
        },
        page: 'Buttons',
        board: 'Button group toggles',
        symbol: { size, shape: size, position: size, fullWidth: (value) => (value === true || value === 'true' ? 'Full Width' : '') },
        // A toggle's dividers depend on its place and its neighbours', so each place has its own starters.
        style: ['appearance', 'status', 'pressed', 'disabled', 'position'],
        labels: { pressed: { true: 'Pressed', false: 'Unpressed' }, disabled: { true: 'Disabled', false: 'Default' } },
        sharesStyles: 'button-group',
        starter: { size: 'medium', shape: 'rectangle', position: 'first', fullWidth: false, appearance: 'filled', status: 'primary', pressed: true, disabled: false },
        parts: { root: 'Toggle' }
    },
    'slider': {
        name: 'Slider',
        code: {
            inputs: { value: '`value`, a number, or a `range`\'s `{ start, end }`; the kit has single sliders in steps of 10, and ranges at 20–70.' },
            notes: ['Its labels are its `min` and `max`, 0 and 100 unless set: write the slider\'s own range in them, as the thumb\'s place is its value\'s share of that range. Drawn wider or narrower, the fill and thumbs keep their share.']
        },
        page: 'Form controls',
        board: 'Sliders',
        // Where its thumb is changes its layout, so each value is a symbol; swapping one for another keeps the overrides.
        symbol: { size, range: (value) => (value ? 'Range' : 'Single'), value: (value) => `${String(value)}%` },
        style: ['status', 'state'],
        // A slider drawn wider keeps its value: the fill at its share of the track, the thumbs and ticks at theirs.
        relative: ['Fill'],
        floats: ['Thumb', 'Thumb 2', 'Tick'],
        starter: { size: 'medium', range: false, value: '40', status: 'primary', state: 'default' },
        parts: {
            '.slider-track': 'Track',
            '.slider-fill': 'Fill',
            '.slider-tick': 'Tick',
            '.slider-thumb': 'Thumb',
            '.slider-value': 'Value',
            '.slider-labels': 'Labels',
            '.slider-label': 'Label'
        }
    },
    'file-drop': {
        name: 'File Drop',
        page: 'Form controls',
        board: 'File drops',
        // Dragging over shows an overlay in place of the prompt.
        symbol: { size, shape: size, state: (value) => (value === 'drag-over' ? 'Drag Over' : 'Prompt'), fullWidth: (value) => (value === true || value === 'true' ? 'Full Width' : '') },
        style: ['status', 'state'],
        starter: { size: 'medium', shape: 'rectangle', status: 'basic', state: 'default', fullWidth: false },
        parts: { '.prompt': 'Prompt' },
        code: { notes: ['The prompt\'s icon swapped for another of the kit\'s is `icon`, by its name: `Icon/Outline/image` is `icon="image-outline"`. The prompt\'s text is `prompt`.'] }
    },
    // A trail's crumb, for a design to stack as many as its trail has, e.g. one alone above a page's title.
    'breadcrumb': {
        name: 'Breadcrumb',
        code: {
            class: 'NbBreadcrumbComponent',
            notes: ['An `<nb-breadcrumb>` in an `<nb-breadcrumbs>`, which draws the separator before every crumb but the first and marks the last as the current page. Crumbs side by side are one `<nb-breadcrumbs>` with a crumb for each, in their order.'],
            inputs: {
                place: 'The trail\'s first crumb (`First`), or one after it, with the separator before it.',
                content: 'What the crumb holds: a link to a page, `<a routerLink="…">` (`Link`), or the current page\'s name as text (`Current`), the trail\'s last.'
            }
        },
        selector: 'nb-breadcrumbs nb-breadcrumb',
        refInputs: {
            place: { has: { ':scope > .separator': 'next' }, otherwise: 'first' },
            content: { has: { ':scope > a': 'link' }, otherwise: 'current' }
        },
        refTexts: true,
        page: 'Navigation',
        board: 'Crumbs',
        symbol: { content: size, place: (value) => (value === 'first' ? 'First' : '') },
        style: [],
        starter: { content: 'link', place: 'first' },
        parts: { 'root': 'Crumb', '.separator': 'Separator', 'a': 'Link' }
    },
    'breadcrumbs': {
        name: 'Breadcrumbs',
        page: 'Navigation',
        board: 'Breadcrumbs',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Breadcrumbs', 'nb-breadcrumb': 'Crumb', 'a': 'Link' }
    },
    'pagination': {
        name: 'Pagination',
        page: 'Navigation',
        board: 'Paginations',
        symbol: { size },
        style: [],
        starter: { size: 'medium' },
        parts: { root: 'Pagination' }
    },
    'page-indicator': {
        name: 'Page Indicator',
        page: 'Navigation',
        board: 'Page indicators',
        code: { inputs: { page: 'Its `page`, from 0: the current dot, of its `count`, five as drawn; another count is `Page Indicator Dot`s set side by side.' } },
        // A current dot is wider than the others, so each page has a symbol of its own.
        symbol: { page: (value) => `Page ${Number(value) + 1}` },
        style: ['status'],
        starter: { status: 'primary', page: 1 },
        parts: { 'root': 'Page Indicator', '.active': 'Current Dot', '.page-dot': 'Dot' }
    },
    // A page indicator's dot, for a design to set as many side by side as it has pages.
    'page-indicator-dot': {
        name: 'Page Indicator Dot',
        code: {
            class: 'NbPageIndicatorComponent',
            inputs: { state: 'The `current` dot is the indicator\'s `page`, from 0; the others are its other pages.' },
            notes: ['Dots side by side are an `<nb-page-indicator>` with a `count` of as many dots and the current one\'s `page`, from 0, in the dots\' status: it draws the dots, each a 24 px button around its mark.']
        },
        page: 'Navigation',
        board: 'Page indicator dots',
        symbol: { state: (value) => (value === 'current' ? 'Current' : '') },
        style: ['status'],
        sharesStyles: 'page-indicator',
        // The current dot takes the status's colour; the others are alike in every status.
        starter: { status: 'primary', state: 'current' },
        parts: { root: 'Dot' }
    },
    'tabset': {
        name: 'Tabset',
        code: {
            inputs: { tabs: 'How many `<nb-tab>`s it has, 2 to 5, to swap for as many as a design needs.' },
            notes: ['An `<nb-tab>` pads its content by `tabset-content-padding` (`--tabset-content-padding`), and on screens up to 576 px wide by `tabset-content-small-padding`, which the drawings don\'t show around a design\'s own content; in an `<nb-card>`, both are the card\'s `card-padding`, to line up with its header: set `--tabset-content-padding` on the `<nb-tabset>` for other padding, e.g. `0` for a table reaching the card\'s edges.', 'Tabs short of room stay on one line in code, which scrolls sideways; drawn narrower, the kit\'s run past the end. `overflow="more"` moves those that don\'t fit into a menu at the row\'s end, and `overflow="wrap"` shares the row among them, each icon over its title, e.g. a phone\'s navigation.', 'Each tab is a `Tab/…` symbol: swap any of them for another, e.g. `Tab/Badge` for a badge on that tab, and give it its title again.']
        },
        page: 'Navigation',
        board: 'Tabsets',
        symbol: { fullWidth: (value) => (value ? 'Full Width' : ''), tabs: (value) => (value ? `${String(value)} Tabs` : '') },
        style: [],
        starter: { fullWidth: false, tabs: 4 },
        renamed: { 'Selected Tab': 'Active Tab', 'Selected Tab Link': 'Active Tab Link', 'Selected Tab Label': 'Active Tab Label' },
        parts: {
            'root': 'Tabset',
            '.tabset': 'Tabs',
            '.selected': 'Selected Tab',
            '.disabled': 'Disabled Tab',
            '.tab': 'Tab',
            '.tab-link': '{parent} Link',
            '.tab-text': '{parent} Label',
            'nb-tab': 'Content'
        }
    },
    'tab': {
        name: 'Tab',
        inline: ['badge'],
        code: {
            class: 'NbTabComponent',
            inputs: { content: 'A `tabTitle`, with a `tabIcon` (`icon`) or a `badgeText` (`badge`), whose colour is `badgeStatus`, or `badgeDot` for a dot alone.', state: '`selected` is the tab\'s `selected`, `disabled` its `disabled`; `hover` comes with interaction.' },
            notes: ['Tabs that switch content in the page are an `<nb-tabset>`\'s; tabs that link to pages, e.g. a header\'s navigation, are an `<nb-route-tabset [tabs]>` with `outlet="false"`, which looks the same by its own `route-tabset-*` variables.', 'A tab\'s badge is drawn `danger`: another colour is a `Badge/<Status>` style on its `Badge`, e.g. `Badge/Primary`, its `badgeStatus` in code.', 'On screens up to 576 px wide, code pads a tab by `tabset-tab-small-padding`, 12 × 16 px, or `route-tabset-tab-small-padding`, where the kit draws 16 × 24 px: a phone\'s tabs are narrower than drawn, and more fit across it.']
        },
        // A tabset's tabs are these, so a design shows which is selected by their looks.
        selector: 'nb-tabset li.tab',
        refInputs: {
            content: { has: { 'nb-badge': 'badge', 'nb-icon': 'icon' }, otherwise: 'text' },
            state: { classes: { selected: 'selected', disabled: 'disabled' }, otherwise: 'default' }
        },
        refTexts: true,
        page: 'Navigation',
        board: 'Tabs',
        symbol: { content: size },
        style: ['state'],
        starter: { content: 'text', state: 'default' },
        // A badge's colour is its status, which a design chooses.
        restyle: ['Badge'],
        renamed: { 'Tab/Selected': 'Tab/Active', 'Tab Link/Selected': 'Tab Link/Active', 'Tab Link Before/Selected': 'Tab Link Before/Active' },
        parts: { 'root': 'Tab', '.tab-link': 'Link', '.tab-text': 'Title', 'nb-icon': 'Icon', 'nb-badge': 'Badge' }
    },
    'actions': {
        name: 'Actions',
        inline: ['badge'],
        code: { notes: ['Each action after the first has a divider before it (`actions-divider-*`).'] },
        page: 'Navigation',
        board: 'Actions',
        symbol: { size },
        style: [],
        starter: { size: 'medium' },
        parts: { root: 'Actions' }
    },
    // An action, to compose a design's own actions with.
    'action': {
        name: 'Action',
        // Its badges are drawn in place, as the kit's menu items' aren't.
        inline: ['badge'],
        code: {
            class: 'NbActionComponent',
            notes: ['In an `<nb-actions>`, each action after the first has a divider before it, as the Actions symbols show; for actions side by side without one, as these parts are drawn, set `--actions-divider-width: 0` on the `<nb-actions>` (or the theme\'s `actions-divider-width`).'],
            inputs: { size: 'The `size` of the `<nb-actions>` it\'s in.', content: 'An `icon`, with `badgeDot` (`dot`) or a `badgeText` (`badge`).', state: '`disabled` is its `disabled`.' } },
        page: 'Navigation',
        board: 'Action items',
        symbol: { size, content: (value) => title(String(value)) },
        style: ['state'],
        starter: { size: 'medium', content: 'icon', state: 'default' },
        parts: { root: 'Action' }
    },
    // A step of a stepper, in each state, for designs to show how far along they are.
    'stepper-step': {
        name: 'Stepper Step',
        code: {
            class: 'NbStepComponent',
            notes: ['A step of an `<nb-stepper>`, which the stepper draws for each `<nb-step>` with its `label`.'],
            inputs: {
                orientation: 'The stepper\'s `orientation`.',
                state: 'The stepper\'s `selectedIndex` is the `current` step; another is `completed` while it\'s marked `completed`, or was visited with its `stepControl` valid, and `upcoming` otherwise.'
            }
        },
        selector: 'nb-stepper .step',
        page: 'Navigation',
        board: 'Stepper steps',
        symbol: { orientation: size, state: size },
        style: [],
        starter: { orientation: 'horizontal', state: 'upcoming' },
        refInputs: {
            orientation: { from: 'nb-stepper', classes: { horizontal: 'horizontal', vertical: 'vertical' } },
            state: { classes: { selected: 'current', completed: 'completed' }, otherwise: 'upcoming' }
        },
        refTexts: true,
        parts: { 'root': 'Step', '.label-index': 'Index', '.label': 'Label' }
    },
    'stepper': {
        name: 'Stepper',
        code: { inputs: { device: 'The window\'s width: up to 576 px, a phone\'s, a horizontal stepper shows the current step\'s label alone, unless `compact="false"`.', current: 'The current step, `…/Step 1` to `…/Step 4`: the stepper\'s `selectedIndex` is one less, and the steps before it are `completed`, or were visited with their `stepControl` valid.' }, notes: ['On a screen up to 576 px wide, a horizontal stepper shows the current step\'s label alone, under the steps\' indexes; a phone screen that shows every label is `compact="false"`.', 'A connector has the look of the step before it: after a completed step, `Stepper Past Connector`; give a connector that look where the design completes the step before it, as code does.'] },
        page: 'Navigation',
        board: 'Steppers',
        // A phone's window shows a horizontal stepper's current label alone, which a resized symbol can't.
        variants: ['device=laptop', 'device=phone'],
        viewports: { 'device=phone': { width: 390, height: 844 } },
        symbol: { orientation: size, device: (value) => (value === 'phone' ? 'Phone' : ''), current: (value) => `Step ${String(value)}` },
        style: [],
        restyle: ['Connector', 'Past Connector'],
        starter: { orientation: 'horizontal', device: 'laptop', current: 2 },
        parts: {
            'root': 'Stepper',
            '.completed': 'Completed Step',
            '.selected': 'Current Step',
            '.step': 'Step',
            '.connector-past': 'Past Connector',
            '.connector': 'Connector',
            '.label-index': '{parent} Index',
            '.label': '{parent} Label',
            '.step-content': 'Content'
        }
    },
    'menu': {
        name: 'Menu',
        inline: ['badge'],
        page: 'Navigation',
        board: 'Menus',
        symbol: { orientation: size },
        style: [],
        starter: { orientation: 'vertical' },
        parts: {
            'root': 'Menu',
            '.active': 'Selected Item',
            '.menu-group': 'Group',
            '.menu-icon': '{parent} Icon',
            '.expand-state': '{parent} Expand Icon',
            '.menu-title': '{parent} Title',
            'nb-badge': '{parent} Badge',
            'a': 'Item',
            '.menu-item': 'Row',
            '.menu-items': 'Items'
        }
    },
    // The parts of the larger components, for designs to compose their own, e.g. a menu of their items.
    'menu-item': {
        name: 'Menu Item',
        code: { class: 'NbMenuComponent', notes: ['A badge, `Menu Item/Badge`\'s `Badge`, is the kit\'s: give its `Body` another status\'s style, e.g. `Badge/Success`, and its `Text` that status\'s colour, e.g. `Text/Control/Success`, the item\'s `badge: { text, status }` in code.'], inputs: { kind: 'An `NbMenuItem` in the menu\'s `items`: with an `icon` (`icon`), `children` and `expanded` (`collapsed`, `expanded`), in a parent\'s `children` (`child`), `group: true` (`group`) or a `badge` (`badge`); without an `icon`, a title alone (`text`) or with `children` (`text-collapsed`, `text-expanded`).', status: 'The item\'s `status`, e.g. `danger` for one that deletes; the kit draws an item and a title alone in it.', state: '`selected` is the item\'s `selected`; `hover` comes with interaction.' } },
        page: 'Navigation',
        board: 'Menu items',
        // A selected item has its indicator bar.
        // A kind without an icon reads as words, e.g. `text-collapsed` as `Text Collapsed`.
        // A danger item reads its status after its kind, e.g. `Menu Item/Icon/Danger/Selected`.
        symbol: { kind: (value) => String(value).split('-').map(title).join(' '), status: (value) => (value === 'danger' ? 'Danger' : ''), state: (value) => (value === 'selected' ? 'Selected' : '') },
        style: ['state'],
        starter: { kind: 'icon', status: 'basic', state: 'default' },
        parts: {
            'root': 'Item',
            'a': 'Link',
            '.menu-title': 'Title',
            '.menu-icon': 'Icon',
            '.expand-state': 'Expand Icon',
            'nb-badge': 'Badge'
        }
    },
    // A context menu's item, e.g. a section in a site's open phone menu, for a design to swap between plain and selected.
    'context-menu-item': {
        name: 'Context Menu Item',
        code: {
            class: 'NbContextMenuDirective',
            parts: { 'Shortcut': 'the item\'s `keys` or `shortcut`', 'Shortcut Text': 'the item\'s `keys` or `shortcut`' },
            notes: [
                'An `NbMenuItem` of the `nbContextMenu`\'s items, which the menu draws for each, in its order.',
                'A shortcut, its `Shortcut` shown, is the item\'s `keys`, e.g. `Mod+E`, which code writes as the platform does (`⌘E`, `Ctrl+E`) and binds, or its `shortcut`, the text as you wrote it, which code only shows.',
                'A menu is as wide as its widest item, `context-menu-min-width` at least, in code; the kit\'s items keep the width they\'re drawn at, so widen the menu where a title and its shortcut need more room.'
            ],
            inputs: {
                content: 'The item\'s `title`, with an `icon` (`icon`); `divider` is `NbMenuItem.divider()`, a line between groups of items.',
                status: 'The item\'s `status`, e.g. `danger` for one that deletes.',
                state: '`selected` is the item whose `link` is the page\'s, or with `selected: true`; a page that is none of the items\', e.g. a site\'s home page in its sections\' menu, has none selected. `hover` comes with interaction.',
                place: 'The last item, `last`, has no divider below it, nor does the last of a group before a `divider`.'
            }
        },
        selector: 'nb-context-menu .menu-item, nb-context-menu .menu-divider',
        refInputs: {
            content: { classes: { 'menu-divider': 'divider' }, has: { ':scope > a nb-icon': 'icon' }, otherwise: 'text' },
            status: { classes: { 'status-danger': 'danger' }, otherwise: 'basic' },
            state: { classes: { 'menu-divider': '' }, has: { ':scope > a.active': 'selected' }, otherwise: 'default' },
            place: { matches: { ':last-child': 'last', ':has(+ .menu-divider)': 'last' }, otherwise: 'middle' }
        },
        refTexts: true,
        page: 'Navigation',
        board: 'Context menu items',
        // Each state is a symbol, as a step's is, so swapping a row for the selected one brings the selected look. A
        // divider has no state.
        symbol: { content: size, status: (value) => (value === 'danger' ? 'Danger' : ''), state: (value) => (value ? size(value) : ''), place: (value) => (value === 'last' ? 'Last' : '') },
        style: [],
        starter: { content: 'text', status: 'basic', state: 'default', place: 'middle' },
        parts: { 'root': 'Item', 'a': 'Link', '.menu-title': 'Title', '.menu-icon': 'Icon', '.menu-shortcut': 'Shortcut', 'hr': 'Line' },
        // The item's shortcut, drawn hidden, for a design to show, with the room before it.
        optional: ['Shortcut']
    },
    'context-menu': {
        name: 'Context Menu',
        code: { class: 'NbContextMenuDirective' },
        page: 'Navigation',
        board: 'Context menus',
        symbol: {},
        style: [],
        starter: {},
        // The menu is `context-menu-min-width` wide, its items' rows as wide as it.
        sized: ['nb-context-menu'],
        parts: {
            'root': 'Context Menu', 'nb-menu': 'Menu',
            '.active': 'Selected Item',
            '.menu-group': 'Group',
            '.menu-icon': '{parent} Icon',
            '.expand-state': '{parent} Expand Icon',
            '.menu-title': '{parent} Title',
            'nb-badge': '{parent} Badge',
            'a': 'Item',
            '.menu-item': 'Row',
            '.menu-items': 'Items'
        }
    },
    'layout': {
        name: 'Layout',
        inline: ['badge'],
        code: {
            inputs: { sidebar: 'The `<nb-sidebar>`\'s `state`.' },
            notes: [
                '`Layout/Brand` is the app\'s own brand, e.g. its logo, in the header\'s markup: a design swaps it for a symbol of its own.',
                'The header is `header-height` tall, padded by `header-padding`; the column pads the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and `layout-small-padding` below 768 px, which the column has as `--nb-layout-padding` at the window\'s width. For a page whose blocks run edge to edge, e.g. a hero, set `--nb-layout-column-padding` on the layout for that page, e.g. `nb-layout:has(app-home) { --nb-layout-column-padding: 0 }`, and pad its other sections with `padding: var(--nb-layout-padding)`, or a band that runs edge to edge its content with `padding-inline: var(--nb-layout-gutter)`, the column\'s side padding.'
            ]
        },
        page: 'Navigation',
        board: 'Layouts',
        viewport: { width: 1280, height: 800 },
        variants: ['sidebar=expanded', 'sidebar=compacted', 'sidebar=collapsed'],
        symbol: { sidebar: size },
        style: [],
        // The column and the sidebar take the screen's height, so a layout drawn on a longer screen fills it.
        scrolls: 'Column',
        slots: ['Brand'],
        starter: { sidebar: 'expanded' },
        parts: {
            'root': 'Layout',
            '.kit-brand': 'Brand',
            'nb-layout-header': 'Header',
            'nb-sidebar': 'Sidebar',
            'nb-layout-column': 'Column',
            'nb-layout-footer': 'Footer',
            'nav': '{parent} Bar',
            '.active': 'Selected Item',
            '.menu-icon': '{parent} Icon',
            '.menu-title': '{parent} Title',
            'a': 'Item',
            '.menu-item': 'Row'
        }
    },
    // The layout's parts, empty, for designs to compose their own screens: what they hold is a design's own.
    'layout-header': {
        name: 'Layout Header',
        page: 'Navigation',
        board: 'Layout headers',
        viewport: { width: 1280, height: 800 },
        variants: ['parts=1&sidebar=expanded'],
        symbol: {},
        style: [],
        container: true,
        // Its bar is `header-height` tall, whatever it holds.
        sized: ['nb-layout-header > nav'],
        starter: {},
        parts: { root: 'Header' }
    },
    'sidebar': {
        name: 'Sidebar',
        page: 'Navigation',
        board: 'Sidebars',
        viewport: { width: 1280, height: 800 },
        variants: ['parts=1&sidebar=expanded', 'parts=1&sidebar=compacted'],
        symbol: { state: size },
        style: [],
        container: true,
        starter: { state: 'expanded' },
        parts: { root: 'Sidebar' }
    },
    'layout-footer': {
        name: 'Layout Footer',
        page: 'Navigation',
        board: 'Layout footers',
        viewport: { width: 1280, height: 800 },
        variants: ['parts=1&sidebar=expanded'],
        symbol: {},
        style: [],
        container: true,
        starter: {},
        parts: { root: 'Footer' }
    },
    'route-tabset': {
        name: 'Route Tabset',
        page: 'Navigation',
        board: 'Route tabsets',
        code: {
            notes: [
                'It shows the active route under its tabs in a `router-outlet` of its own; as navigation alone, e.g. in a header, set `outlet="false"`.',
                'Tabs short of room stay on one line in code, which scrolls sideways, e.g. a header\'s at a tablet\'s width; drawn narrower, the kit\'s run past the end: shorten their titles, or show fewer, where they don\'t fit, or set `overflow="more"`, which moves those that don\'t fit into a menu at the row\'s end.',
                'A line runs along the tabs\' width, `route-tabset-divider-*`, which tabs in a header may not show: `--route-tabset-divider-width: 0`.'
            ],
            inputs: { tabs: 'How many `tabs` it has: a `bar` has 3 to 5, the others 2 to 5, or 4 at full width, to swap for as many as a design needs.' }
        },
        // Tabs folded into a menu button are that button, drawn in place, e.g. in a phone's header.
        selector: 'nb-route-tabset:not(.collapsed)',
        refInputs: {
            appearance: { classes: { 'appearance-bar': 'bar' }, otherwise: 'tabs' },
            fullWidth: { classes: { 'full-width': 'true' }, otherwise: 'false' },
            tabs: { count: '.route-tab' }
        },
        refTexts: true,
        // A phone's navigation along the bottom, `bar`, with as many tabs as a design needs.
        symbol: {
            appearance: (value) => (value === 'bar' ? 'Bar' : ''),
            fullWidth: (value) => (value ? 'Full Width' : ''),
            tabs: (value) => (value ? `${String(value)} Tabs` : '')
        },
        // A bar's texts have fonts of their own, so its styles are its own too.
        style: ['appearance'],
        labels: { appearance: { tabs: 'Tabs', bar: 'Bar' } },
        starter: { appearance: 'tabs', fullWidth: false, tabs: 4 },
        ownHeights: ['Route Tabset'],
        renamed: { 'Selected Tab': 'Active Tab', 'Selected Tab Link': 'Active Tab Link', 'Selected Tab Icon': 'Active Tab Icon', 'Selected Tab Label': 'Active Tab Label' },
        parts: { 'root': 'Route Tabset', '.selected': 'Selected Tab', '.disabled': 'Disabled Tab', '.route-tab': 'Tab', '.tab-link': '{parent} Link', '.tab-icon': '{parent} Icon', '.tab-text': '{parent} Label' }
    },
    // A route tabset's tab, in a header or a phone's bar: a route tabset's tabs are these, so a design shows which is
    // selected by their looks.
    'route-tab': {
        name: 'Route Tab',
        inline: ['badge'],
        code: {
            class: 'NbRouteTabsetComponent',
            notes: ['A tab of an `<nb-route-tabset [tabs]>`, which it draws for each of its `tabs`: an `NbRouteTab`.', 'A tab\'s badge is drawn `danger`: another colour is a `Badge/<Status>` style on its `Badge`, e.g. `Badge/Primary`, its `badgeStatus` in code.'],
            inputs: {
                appearance: 'The route tabset\'s `appearance`.',
                content: 'The tab\'s `title`, with an `icon` (`icon`) or a `badgeText` (`badge`), whose colour is `badgeStatus`, or `badgeDot` for a dot alone; a `bar`\'s tabs have an icon over their title.',
                state: 'The tab whose `route` is the page\'s is `selected`, one with `disabled` is `disabled`; `hover` comes with interaction. A section\'s tab selected on its sub-pages too, e.g. a piece\'s page under Pieces, takes `activeLinkOptions: { paths: \'subset\' }`; tabs ignore the page\'s query and fragment by default, e.g. `/days?day=16` keeps Days selected.'
            }
        },
        selector: 'nb-route-tabset .route-tab',
        refInputs: {
            appearance: { from: 'nb-route-tabset', classes: { 'appearance-bar': 'bar' }, otherwise: 'tabs' },
            content: { has: { 'nb-badge': 'badge', 'nb-icon': 'icon' }, otherwise: 'text' },
            state: { classes: { selected: 'selected', disabled: 'disabled' }, otherwise: 'default' }
        },
        refTexts: true,
        page: 'Navigation',
        board: 'Route tabs',
        symbol: { appearance: (value) => (value === 'bar' ? 'Bar' : ''), content: size },
        // A bar's texts have fonts of their own, so its styles are its own too.
        style: ['appearance', 'state'],
        labels: { appearance: { tabs: 'Tabs', bar: 'Bar' } },
        starter: { appearance: 'tabs', content: 'text', state: 'default' },
        // A badge's colour is its status, which a design chooses.
        restyle: ['Badge'],
        renamed: {
            'Route Tab/Tabs/Selected': 'Route Tab/Tabs/Active',
            'Route Tab/Bar/Selected': 'Route Tab/Bar/Active',
            'Route Tab Link/Selected': 'Route Tab Link/Active',
            'Route Tab Link Before/Selected': 'Route Tab Link Before/Active'
        },
        parts: { 'root': 'Tab', '.tab-link': 'Link', '.tab-icon': 'Icon Box', '.tab-text': 'Title', 'nb-badge': 'Badge' }
    },
    // An app's screen that adapts to the device: on a laptop or a tablet, a header with its tabs, actions and user; on
    // a phone, a top bar whose actions fold into a menu, a drawer with the user and the account's links, and the tabs
    // along the bottom. One layout's markup at every size.
    'adaptive-layout': {
        name: 'Adaptive Layout',
        inline: ['badge'],
        code: {
            class: 'NbLayoutComponent',
            inputs: {
                device: 'The window\'s width: a phone\'s is below `md`, 768 px, where `*nbShownBelow` and `*nbShownAbove` show the phone\'s parts or the others, and the header\'s actions `collapse` into a menu.',
                drawer: 'The phone\'s `fixed` `drawer` sidebar expanded, e.g. by the top bar\'s menu button with `NbSidebarService.toggle()`.',
                tabs: 'How many sections the header\'s tabs have, 3 to 5, `…/3 Tabs` and `…/5 Tabs` beside the four of `Adaptive Layout/Laptop` and `/Tablet`; on a phone, swap its bar for `Route Tabset/Bar/3 Tabs` to `/5 Tabs`.'
            },
            notes: [
                'What changes with the width, at Lyra\'s breakpoints: from 992 px (`lg`, a laptop) the header has the tabs, the actions and the user with their name, and the page `layout-padding`; from 768 px (`md`, a tablet) the user is its picture alone and the page `layout-medium-padding`; below 768 px (a phone) the header is a menu button, the brand and the actions folded into a menu, the tabs a bar in the footer, the user in the drawer, and the page `layout-small-padding`; up to 576 px, tabs and tab content take their `…-small-padding`. A design\'s own text styles named for a size, e.g. `Greeting/Tablet`, change at the same widths; its own elements change where the design draws them changing.',
                '`Adaptive Layout/Brand` is the app\'s own brand, e.g. its logo, in the header\'s markup: a design swaps it for a symbol of its own.',
                'The header is `header-height` tall, padded by `header-padding`; the column pads the page by `layout-padding` from 992 px wide, `layout-medium-padding` below it and `layout-small-padding` below 768 px, which the column has as `--nb-layout-padding` at the window\'s width. For a page whose blocks run edge to edge, e.g. a hero, set `--nb-layout-column-padding` on the layout for that page, e.g. `nb-layout:has(app-home) { --nb-layout-column-padding: 0 }`, and pad its other sections with `padding: var(--nb-layout-padding)`, or a band that runs edge to edge its content with `padding-inline: var(--nb-layout-gutter)`, the column\'s side padding.',
                'A phone top bar drawn otherwise on some pages, e.g. a back button in place of the menu button on a page inside a section, or a page\'s own action, is the layout\'s one header reading the page\'s route: its `data` says what it shows, e.g. `{ back: \'/studio\', actions: [\'add\'] }`, which the layout reads from the deepest active route as the router navigates, showing the menu button where there\'s no `back`; the section\'s tab stays active on its pages, as their routes are its children, with `activeLinkOptions: { paths: \'subset\' }`.',
                'A bar a page fixes above the phone\'s tab bar, e.g. its main action, sits at `bottom: var(--nb-layout-footer-height)`: the fixed footer sets it on the layout and keeps it to its height.',
                'A phone top bar that shows fewer actions than the laptop\'s header, without a menu for the others, shows each with `*nbShownAbove` or `*nbShownBelow` rather than `collapse`. A search action is an `<nb-action>` that opens an `<nb-search [button]="false">` with `NbSearchService.activateSearch()`, so it folds into the menu with the others.',
                'On a dark header, `header-background-color`, the theme\'s `header-text-color`, `route-tabset-tab-*-text-color`, `actions-icon-color` and `actions-divider-color` colour its parts, and the kit\'s with them; the phone\'s menu button drawn light is a ghost `status="control"` button, and a user\'s name and title follow `user-name-text-color` and `user-title-text-color`, which colour users everywhere, so a header\'s user is often its picture alone, `onlyPicture`.',
                'On a tablet, below `lg`, 992 px, the header\'s user is its picture alone, `[onlyPicture]` from `NbThemeService.breakpoint()`, so the tabs have room beside the actions, five of them with short titles; a header whose tabs don\'t fit there, e.g. with long titles, folds them into a menu, `collapse="menu" below="lg"`.',
                'One `<nb-layout>` at every size: an `<nb-layout-header fixed>` with the brand, an `<nb-route-tabset *nbShownAbove="\'md\'" outlet="false">` (with `showIcons="false"` where the header\'s tabs are text and the phone bar\'s have icons) and an `<nb-actions collapse="menu" below="md">` whose last action holds the `<nb-user>` above `md`; on a phone, a menu button before the brand that opens an `<nb-sidebar fixed drawer tag="drawer" closeOnNavigation>` with `NbSidebarService.toggle(false, \'drawer\')`; an `<nb-layout-column>` with the page; and an `<nb-layout-footer fixed *nbShownBelow="\'md\'">` with an `<nb-route-tabset appearance="bar" outlet="false">`. The Layout, Sidebar, Actions and Tabs pages show each part.'
            ]
        },
        page: 'Navigation',
        board: 'Adaptive layouts',
        viewport: { width: 1440, height: 900 },
        variants: ['device=laptop', 'device=laptop&tabs=3', 'device=laptop&tabs=5', 'device=tablet', 'device=tablet&tabs=3', 'device=tablet&tabs=5', 'device=phone', 'device=phone&drawer=open'],
        viewports: {
            'device=tablet': { width: 834, height: 1112 },
            'device=tablet&tabs=3': { width: 834, height: 1112 },
            'device=tablet&tabs=5': { width: 834, height: 1112 },
            'device=phone': { width: 390, height: 844 },
            'device=phone&drawer=open': { width: 390, height: 844 }
        },
        // Four tabs are the layout's own, so the designs made with it keep their symbols' names.
        symbol: { device: size, drawer: (value) => (value === 'open' ? 'Drawer' : ''), tabs: (value) => (Number(value) === 4 ? '' : `${String(value)} Tabs`) },
        style: [],
        fluid: true,
        // The column takes the screen's height, so a layout drawn on a longer screen keeps its footer at the bottom.
        scrolls: 'Column',
        // The header's bar is `header-height` tall, whatever it holds.
        sized: ['nb-layout-header > nav'],
        slots: ['Brand'],
        starter: { device: 'laptop', drawer: 'closed', tabs: 4 },
        parts: {
            'root': 'Layout',
            '.kit-brand': 'Brand',
            'nb-layout-header': 'Header',
            'nb-sidebar': 'Drawer',
            'nb-sidebar-header': 'Drawer Header',
            'nb-layout-column': 'Column',
            'nb-layout-footer': 'Footer',
            'nb-route-tabset': 'Tabs',
            'nb-actions': 'Actions',
            '.drawer-backdrop': 'Backdrop',
            '.menu-icon': '{parent} Icon',
            '.menu-title': '{parent} Title',
            '.menu-item': 'Row'
        }
    },
    // A website's screen: a header with the sections as links and its calls to action, a column for the page's own
    // sections and a footer with the site's links, lined up with the page's sides at every width.
    'site-layout': {
        name: 'Site Layout',
        code: {
            class: 'NbLayoutComponent',
            inputs: {
                device: 'The window\'s width: below `md`, 768 px, the header\'s sections fold into a menu button, `collapse="menu" below="md"`, and `*nbShownAbove` hides the secondary call to action.',
                tabs: 'How many sections the header has, 3 to 5: `…/3 Tabs` and `…/5 Tabs` beside the four of `Site Layout/Laptop` and `/Tablet`; on a phone, they\'re the open menu\'s items.',
                menu: 'The phone\'s menu `open`: the menu the route tabset\'s tabs fold into, `collapse="menu"`, the current page\'s selected, as a click on its button opens it, the button\'s icon a close icon meanwhile, and the page dimmed under it, `overlay-backdrop-background-color` (`backdrop="false"` leaves it clear). Open, the layout draws no page or footer of its own: place it over the page as `Site Layout/Phone` draws it, the same size and place, and the header, the backdrop and the menu show over it.'
            },
            notes: [
                'One `<nb-layout>` at every size: an `<nb-layout-header>` with the brand, an `<nb-route-tabset outlet="false" showIcons="false" collapse="menu" below="md">` of the sections, here with `--route-tabset-divider-width: 0`, and the calls to action as buttons, which the folded tabs\' menu button follows, at the header\'s end; an `<nb-layout-column>` with the page; and an `<nb-layout-footer>` with the site\'s own markup, e.g. the brand, columns of links and a copyright line.',
                'The header, the footer and the page line up at the sides: `nb-layout { --header-padding: 0 var(--nb-layout-gutter); --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem }`, as `--nb-layout-gutter` is the column\'s side padding at the window\'s width, `layout-gutter`, `layout-medium-gutter` below 992 px and `layout-small-gutter` below 768 px. A page whose sections run edge to edge, e.g. a hero, sets `--nb-layout-column-padding: 0` on the layout and pads them with `padding-inline: var(--nb-layout-gutter)`.',
                '`Site Layout/Brand` is the site\'s own brand, e.g. its logo, in the header and the footer: a design swaps it for a symbol of its own. The footer\'s links and texts are the design\'s own, in as many columns as it needs.',
                'The sections\' look is the route tabset\'s, `route-tabset-tab-*`, which a theme gives a site\'s links, e.g. their case, `route-tabset-tab-text-transform`, or no underline, `route-tabset-tab-underline-width: 0`.'
            ]
        },
        page: 'Navigation',
        board: 'Site layouts',
        viewport: { width: 1440, height: 900 },
        variants: ['device=laptop', 'device=laptop&tabs=3', 'device=laptop&tabs=5', 'device=tablet', 'device=tablet&tabs=3', 'device=tablet&tabs=5', 'device=phone', 'device=phone&menu=open'],
        viewports: {
            'device=tablet': { width: 834, height: 1112 },
            'device=tablet&tabs=3': { width: 834, height: 1112 },
            'device=tablet&tabs=5': { width: 834, height: 1112 },
            'device=phone': { width: 390, height: 844 },
            'device=phone&menu=open': { width: 390, height: 844 }
        },
        // Four tabs are the layout's own, so the designs made with it keep their symbols' names.
        symbol: { device: size, menu: (value) => (value === 'open' ? 'Menu Open' : ''), tabs: (value) => (Number(value) === 4 ? '' : `${String(value)} Tabs`) },
        style: [],
        fluid: true,
        // The column takes the screen's height, so a layout drawn on a longer screen keeps its footer at the bottom.
        scrolls: 'Column',
        // The footer's columns of links share its width, as a grid's do, however wide the about column leaves it.
        shares: ['Link Columns'],
        // The open menu is under its button, wherever a taller or shorter header puts that.
        hangs: { Menu: 'Menu Button' },
        // The header's bar is `header-height` tall, whatever it holds.
        sized: ['nb-layout-header > nav'],
        slots: ['Brand'],
        starter: { device: 'laptop', menu: 'closed', tabs: 4 },
        parts: {
            'root': 'Layout',
            '.kit-brand': 'Brand',
            'nb-layout-header': 'Header',
            'nb-layout-column': 'Column',
            'nb-layout-footer': 'Footer',
            'nav': '{parent} Bar',
            'nb-route-tabset': 'Sections',
            '.kit-actions': 'Actions',
            '.kit-second-action': 'Second Action',
            '.kit-main-action': 'Main Action',
            '.menu-button': 'Menu Button',
            '.cdk-overlay-backdrop': 'Backdrop',
            '.kit-footer': 'Columns',
            '.kit-link-columns': 'Link Columns',
            '.kit-about': 'About',
            '.kit-links': 'Links',
            '.kit-copyright': 'Copyright',
            'a': 'Link',
            'p': 'Tagline',
            'nb-context-menu': 'Menu',
            '.menu-items': 'Items',
            '.menu-item': 'Row',
            // The sections' tabs keep their name where one is the current page's; the open menu's current item is
            // its selected one.
            '.route-tab': 'Route Tab',
            '.active': 'Selected Item',
            '.menu-title': '{parent} Title'
        }
    },
    // A table of contents' entry, for a design to stack as many as its page has headings, e.g. a page's own sections.
    'toc-entry': {
        name: 'Table of Contents Entry',
        code: {
            class: 'NbTocComponent',
            notes: ['An entry of an `<nb-toc>`, which lists the headings of its `container` and links to each: entries stacked are one `<nb-toc>` over the content whose headings they name, in their order. It marks the current one itself as the page scrolls.'],
            inputs: {
                level: 'A section\'s heading, an `h2` (`Top`), or one under it, an `h3` (`Nested`), which the list indents under the `h2` before it.',
                selected: 'The section in view (`Selected`), which the list marks as the page scrolls; at the top of the page, the first.'
            }
        },
        selector: 'nb-toc a',
        refInputs: {
            level: { matches: { 'li li > a': 'nested' }, otherwise: 'top' },
            selected: { classes: { selected: 'true' }, otherwise: 'false' }
        },
        refTexts: true,
        page: 'Navigation',
        board: 'Table of contents entries',
        symbol: { level: size, selected: (value) => (value === true || value === 'true' ? 'Selected' : '') },
        style: [],
        starter: { level: 'top', selected: 'false' },
        renamed: {
            'Table of Contents Entry/Top/Selected': 'Table of Contents Entry/Top/Current',
            'Table of Contents Entry/Nested/Selected': 'Table of Contents Entry/Nested/Current',
            'Table of Contents Entry Left/Selected': 'Table of Contents Entry Left/Current'
        },
        parts: { root: 'Entry' }
    },
    'toc': {
        name: 'Table of Contents',
        page: 'Navigation',
        board: 'Tables of contents',
        symbol: {},
        style: [],
        starter: {},
        renamed: { 'Selected Entry': 'Current Entry' },
        parts: { 'root': 'Table of Contents', '.selected': 'Selected Entry', 'a': 'Entry' }
    },
    'progress-bar': {
        name: 'Progress Bar',
        page: 'Feedback',
        board: 'Progress bars',
        code: {
            inputs: { value: '`value`; the kit has bars and rings in steps of 10, and `helpers.js`\' `setProgress` sets one to the nearest, showing the exact value where it shows one.', displayValue: '`displayValue`, the value shown in the bar or the ring, `…/Value`; without it, as code draws by default, none.' },
            notes: ['Its track is the page\'s colour, `background-basic-color-3`: on the page itself rather than a card, it needs its own, e.g. `progress-bar-primary-background-color`.']
        },
        // How full it is changes its layout, so each value is a symbol; swapping one for another keeps the overrides.
        symbol: { shape: size, size, value: (value) => `${String(value)}%`, displayValue: (value) => (value ? 'Value' : '') },
        style: ['status'],
        starter: { shape: 'bar', size: 'medium', value: 60, displayValue: false, status: 'primary' },
        relative: ['Value'],
        sized: ['nb-progress-bar', '.progress-container', '.progress-value'],
        parts: { 'root': 'Progress Bar', '::before': 'Ring', '.progress-container': 'Track', '.progress-value': 'Value', '.progress-ring-content': 'Content' }
    },
    'spinner': {
        name: 'Spinner',
        page: 'Feedback',
        board: 'Spinners',
        symbol: { size },
        style: ['status'],
        starter: { size: 'medium', status: 'primary' },
        parts: { 'root': 'Spinner', 'nb-spinner': 'Overlay', '.spin-circle': 'Circle', '.message': 'Message' }
    },
    'skeleton': {
        name: 'Skeleton',
        page: 'Feedback',
        board: 'Skeletons',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Skeleton', '.nb-skeleton-circle': 'Circle', '.nb-skeleton-sized': 'Short Line', '.nb-skeleton': 'Line' }
    },
    'list': {
        name: 'List',
        page: 'Content',
        board: 'Lists',
        symbol: {},
        style: [],
        starter: {},
        wraps: ['Item Title'],
        parts: { 'root': 'List', 'nb-list-item': 'Item', 'nb-list-item-title': '{parent} Title', 'nb-list-item-description': '{parent} Description' }
    },
    'list-item': {
        name: 'List Item',
        code: {
            inputs: {
                place: 'An item of an `<nb-list>` placed directly in an `<nb-card>` (`In Card`), whose items line up with the card\'s header by `list-card-edge-padding` and whose dividers reach the card\'s edges; or in an `<nb-card-body>` (`In Card Body`), drawn in a frame padded as a `Card Body`, whose items and dividers line up with the body\'s text.',
                start: 'What comes before the title (`Start`): an `<nb-user onlyPicture>` as drawn, or what the design swaps it for, e.g. an `<nb-icon>` or an element of its own, first in the `<nb-list-item>`.',
                end: 'An `<nb-list-item-actions>` after the title (`Actions`), with what\'s at the item\'s end, e.g. a tag, a badge or a button; the tag it draws is `size="small"`. With an `<nb-icon>` alone in it (`Icon`), e.g. a chevron on a link\'s row, its `Icon Glyph` the icon.',
                content: 'What the item holds: a `title` with an `<nb-list-item-description>`, a title alone (`Title Only`), or a spinner (`Loading`), the item the list shows while more load: not an item of the app\'s own, but the `<nb-list>`\'s `[loading]` (after its items) or `[loadingPrevious]` (before them), e.g. `nbInfiniteItems`\' `loading()` and `loadingPrevious()`.'
            },
            notes: [
                'An item\'s description is inside its title: `<nb-list-item-title>Jane Doe <nb-list-item-description>Designer</nb-list-item-description></nb-list-item-title>`.',
                'Rows straight on the page whose text lines up with the text beside them, e.g. links between dividers, have no inset at the sides: draw them with `In Card Body` items, which have none, and set `--list-item-padding-inline: 0` on the `<nb-list>`.'
            ]
        },
        page: 'Content',
        board: 'List items',
        // In a card, lined up with its header; with what's at its end, a tag a design swaps for another component, e.g.
        // a badge or a button.
        symbol: {
            place: (value) => (value === 'card' ? 'In Card' : value === 'body' ? 'In Card Body' : ''),
            start: (value) => (value === 'start' ? 'Start' : ''),
            end: (value) => (value === 'actions' ? 'Actions' : value === 'icon' ? 'Icon' : ''),
            content: (value) => (value === 'loading' ? 'Loading' : value === 'title-only' ? 'Title Only' : '')
        },
        refInputs: { end: { has: { 'nb-list-item-actions > nb-icon:only-child': 'icon', 'nb-list-item-actions': 'actions' }, otherwise: 'none' } },
        style: [],
        starter: {},
        // Its title takes the row's room, and its texts wrap there, as drawn wider or narrower.
        wraps: ['Title'],
        parts: { 'root': 'Item', 'nb-list-item-title': 'Title', 'nb-list-item-description': 'Description', 'nb-icon': 'Icon', 'nb-spinner': 'Spinner', '.spin-circle': 'Circle' }
    },
    'accordion': {
        name: 'Accordion',
        page: 'Content',
        board: 'Accordions',
        symbol: {},
        style: [],
        starter: {},
        parts: {
            'root': 'Accordion',
            '.disabled': 'Disabled Item',
            '.expanded': 'Open Item',
            'nb-accordion-item': 'Item',
            'nb-accordion-item-header': '{parent} Header',
            'nb-accordion-item-body': '{parent} Body'
        }
    },
    // An accordion's item, for a design to stack as many as it needs in a frame with the Accordion style.
    'accordion-item': {
        name: 'Accordion Item',
        code: {
            class: 'NbAccordionItemComponent',
            inputs: { state: 'An `<nb-accordion-item>` with `[expanded]="true"` is `open`, one with `[disabled]="true"` is `disabled`; `closed` otherwise.' },
            notes: ['Items stacked in a frame with the `Accordion` style are an `<nb-accordion>` with an `<nb-accordion-item>` for each, its `<nb-accordion-item-header>` and `<nb-accordion-item-body>`: the accordion rounds the first and last items\' corners and draws the dividers between them, `multi` where more than one is open.', 'Items placed straight on the page, without a frame in the `Accordion` style, are an `<nb-accordion>` without its own border, corners and shadow: `--accordion-border-width: 0`, `--accordion-border-radius: 0` and `--accordion-shadow: none`, with `--accordion-item-background-color: transparent` where the page shows under them.']
        },
        page: 'Content',
        board: 'Accordion items',
        symbol: { state: size },
        style: [],
        starter: { state: 'closed' },
        parts: { 'root': 'Item', 'nb-accordion-item-header': 'Header', 'nb-accordion-item-body': 'Body' }
    },
    'user': {
        name: 'User',
        code: {
            inputs: { content: '`onlyPicture` (`picture`).', avatar: 'A `picture` URL (`image`), or the `name`\'s initials.' },
            notes: ['A picture filled in another colour, its `Picture`\'s fill set on the instance, is the initials\' `color`, e.g. a CSS variable, or a status\'s `status`.', 'Initials in another colour, its `Picture Text`\'s colour set on the instance, are `--user-initials-text-color` on the user, e.g. `style="--user-initials-text-color: var(--color-basic-100)"`.', 'A picture of another size or shape is its size\'s and shape\'s variables on the user, e.g. `--user-medium-width`, `--user-medium-height` and `--user-rectangle-border-radius` with `shape="rectangle"`.']
        },
        selector: 'nb-user',
        page: 'Content',
        board: 'Users',
        // A picture replaces the initials; its image layer takes an image override.
        symbol: { content: (value) => (value === 'picture' ? 'Picture' : 'Full'), size, shape: size, avatar: (value) => (value === 'image' ? 'Image' : '') },
        style: [],
        starter: { content: 'full', size: 'medium', shape: 'round', avatar: 'initials' },
        // A picture's colour, e.g. a member's, is the initials' `color`, and its initials' colour their own variable.
        recolour: ['Picture', 'Picture Text'],
        // Inside another component, e.g. before a list item's title: a picture alone, or with the name, of a photo or
        // initials, as it renders.
        refInputs: {
            content: { has: { '.info-container': 'full' }, otherwise: 'picture' },
            avatar: { has: { '.user-picture.image': 'image' }, otherwise: 'initials' }
        },
        parts: { 'root': 'User', '.user-picture': 'Picture', '.user-name': 'Name', '.user-title': 'Title' }
    },
    'divider': {
        name: 'Divider',
        code: {
            inputs: { kind: '`vertical`; `label` is text inside `<nb-divider>`.' },
            notes: ['It has a margin around it, `divider-margin` (`divider-vertical-margin` down the page), which the drawings leave out: a divider drawn flush sets `--divider-margin: 0`.']
        },
        page: 'Content',
        board: 'Dividers',
        symbol: { kind: size },
        style: [],
        starter: { kind: 'plain' },
        parts: { 'root': 'Divider', '::before': 'Start Line', '::after': 'End Line', '.divider-content': 'Label' }
    },
    'tooltip': {
        name: 'Tooltip',
        code: {
            inputs: { status: '`nbTooltipStatus`.' },
            parts: { 'Shortcut': 'its host\'s `nbKeys`, or `nbTooltipKeys`', 'Shortcut Text': 'its host\'s `nbKeys`, or `nbTooltipKeys`' },
            notes: ['A shortcut, its `Shortcut` shown, is its host\'s `nbKeys`, e.g. `Mod+B`, which code writes as the platform does, in parentheses after the text (`Bold (⌘B)`, `Bold (Ctrl+B)`), and binds, or `nbTooltipKeys` for a shortcut bound elsewhere; it shows where there\'s a mouse or a trackpad. The kit draws it in the text\'s type and colour, as code does unless the theme\'s `tooltip-shortcut-text-*` variables set it apart, e.g. dimmer.']
        },
        page: 'Feedback',
        board: 'Tooltips',
        symbol: {},
        style: ['status'],
        labels: { status: { '': 'Plain' } },
        starter: { status: '' },
        parts: { 'root': 'Tooltip', '.arrow': 'Arrow', '.content': 'Content', '.keys': 'Shortcut' },
        // Its arrow stays in the middle as it grows with its text, or its shortcut shown.
        floats: ['Arrow'],
        // Its host's shortcut after its text, drawn hidden, for a design to show.
        optional: ['Shortcut']
    },
    'popover': {
        name: 'Popover',
        code: {
            notes: [
                'A popover with content of your own, e.g. a card, is `[nbPopover]` with an `ng-template`, whose `let-` variable takes `nbPopoverContext` as it is, e.g. `[nbPopoverContext]="item"` and `let-item`, not `{ $implicit: item }`. `popover-padding` pads a popover\'s text only: a template brings its own, e.g. an `nb-card`\'s body.'
            ]
        },
        page: 'Feedback',
        board: 'Popovers',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Popover', '.arrow': 'Arrow' }
    },
    'toast': {
        name: 'Toast',
        code: {
            class: 'NbToastrService',
            inputs: { status: 'The `status` option of `NbToastrService.show()`.' },
            notes: [
                'Toasts open at a corner of the window or centred at its top or bottom, the config\'s `position`, by default `top-end`. `toastr-offset` (`--toastr-offset`) keeps them from the window\'s edges, e.g. `calc(var(--header-height) + 0.5rem) 1.5rem 0` below a fixed header; each toast has a margin of its own besides, `toastr-margin` (0.5rem).'
            ]
        },
        page: 'Feedback',
        board: 'Toasts',
        symbol: {},
        style: ['status'],
        starter: { status: 'primary' },
        wraps: ['Content Container'],
        parts: { 'root': 'Toast', '.icon-container': 'Icon Box', '.title': 'Title', '.message': 'Message' }
    },
    'dialog': {
        name: 'Dialog',
        code: {
            class: 'NbDialogService',
            notes: [
                'It\'s the dialog `NbDialogService.confirm()` opens: its `title`, `message`, `confirmText`, `cancelText` and the confirm button\'s `status`. For other content, `open()` a component of your own with a card, as the guide\'s Dialogs compose one.',
                'A dialog opens in the middle of the window: place it as drawn with the `position` and `positionOffset` of its config, e.g. `top` and `150px`. One drawn over the whole screen, e.g. a phone board without the layout that a page opens, is `fullScreen: true`, and one along a phone\'s bottom `sheet: true`.',
                'Its container clips what runs past it, e.g. the card\'s shadow from the theme\'s `shadow`: draw what\'s around a dialog, e.g. a shadow or a glow, on the overlay pane, with the config\'s `dialogClass`.',
                'The confirm dialog is as wide as its content, up to 32rem; a narrower drawing is a `max-width` of your own on `nb-confirm-dialog` in the app\'s styles, e.g. `nb-confirm-dialog { max-width: 26rem; }`.'
            ]
        },
        page: 'Feedback',
        board: 'Dialogs',
        symbol: {},
        style: [],
        starter: {},
        wraps: ['Body'],
        parts: {
            'root': 'Dialog',
            'nb-card': 'Card',
            'nb-card-header': 'Header',
            'nb-card-body': 'Body',
            'nb-card-footer': 'Footer',
            '.appearance-outline': 'Cancel Button',
            '.status-danger': 'Confirm Button'
        }
    },
    // A sheet, to place on a phone's screen with a design's own content over it: a dialog `sheet: true` opens.
    'sheet': {
        name: 'Sheet',
        code: {
            class: 'NbDialogService',
            parts: { Handle: '`sheetHandle: true`, or the handle a sheet with two or more `sheetDetents` has' },
            notes: [
                'A dialog `open()` opens with `sheet: true`, whose content is a component of your own with a card, e.g. `<nb-card>` with a `<nb-card-header>` and a `<nb-card-body>`, as the design\'s content over the sheet is. It\'s along the bottom of the screen, as wide as it up to 36rem, its bottom corners square, clear of a phone\'s home bar.',
                'Its height is its content\'s, or the detent it\'s at: `sheetDetents`, e.g. `[\'50%\', \'100%\']`, the heights it rests at, which its handle cycles through and a drag moves it between; `sheetInitialDetent` is the one it opens at. Draw a sheet as tall as the detent it\'s at, one screen for each.',
                'The handle is `sheetHandle: true`; a sheet with two or more detents has one whatever it says, and one without either has none, its `Handle` hidden. With `closeOnBackdropClick`, it\'s swiped down to close.',
                'The page under it dims by `dialog-sheet-backdrop-background-color`, the dialogs\' backdrop unless a theme sets it apart, as `Effect/Backdrop` draws it; `sheetBackdropFrom` leaves the page usable, undimmed, below a detent, e.g. a map under a list that peeks, and `hasBackdrop: false` at every detent.'
            ]
        },
        page: 'Feedback',
        board: 'Sheets',
        viewport: { width: 390, height: 844 },
        symbol: {},
        style: [],
        starter: {},
        container: true,
        parts: { 'root': 'Sheet', '.nb-sheet-handle': 'Handle Box', '::before': 'Handle', 'nb-card': 'Card' },
        // Its handle stays in the middle of its top as it's drawn wider.
        floats: ['Handle Box'],
        // Shown, as a sheet with detents has it, for a design to hide.
        hideable: ['Handle']
    },
    'window': {
        name: 'Window',
        code: { class: 'NbWindowService' },
        page: 'Feedback',
        board: 'Windows',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Window', 'nb-card': 'Card', 'nb-card-header': 'Header', 'nb-card-body': 'Body' }
    },
    'table': {
        name: 'Table',
        code: { notes: ['A `<table nbTable [dataSource]>` lays out its rows from definitions, as Angular CDK\'s table does, not from `<tr>`s written out, which fail with "Missing definitions for header, footer, and row": each column is an `<ng-container nbColumnDef="name">` holding a `<th nbHeaderCell *nbHeaderCellDef>` and a `<td nbCell *nbCellDef="let row; of: source">`, then the rows are `<tr nbHeaderRow *nbHeaderRowDef="columns">` and `<tr nbRow *nbRowDef="let row; of: source; columns: columns">`, `columns` the columns\' names in order. A few rows that don\'t change can be an array, as `dataSource` and `of:` alike.', 'Cells drawn with lines between the rows alone, not between the columns, are `rules="rows"`; a table placed directly in an `<nb-card>` has those already.', 'A row is at least `table-row-min-height` tall and as tall as its cells\' content with `table-cell-padding`, e.g. taller with a button in a cell; rows drawn tighter are `compact`, by `table-compact-cell-padding`, and rows drawn other heights set those variables.', 'Drawn wider or narrower, the columns share the width as a browser\'s do. Its pagination\'s texts are samples: a longer one, e.g. `1–5 of 61,204`, pushes the last buttons past the table\'s edge in Sketch, which doesn\'t lay the row out again; code lays out any numbers.'] },
        page: 'Content',
        board: 'Tables',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Table', 'nb-card': 'Card', 'nb-card-header': 'Header', 'th': 'Header Cell', 'td': 'Cell', 'tr': 'Row', 'thead': 'Head', 'tbody': 'Rows' },
        // Columns share the width the table is drawn at, as a browser's do.
        relative: ['Header Cell', 'Cell']
    },
    'table-header-cell': {
        name: 'Table Header Cell',
        code: { class: 'NbTableComponent', notes: [PAGE_TABLE_NOTE], inputs: { sort: 'A column\'s header with `nbSortHeader`, in a table with `[nbSort]`: `asc` or `desc` while it sorts by the column.', place: CELL_PLACE_INPUT } },
        page: 'Content',
        board: 'Table header cells',
        symbol: { sort: (value) => ({ none: 'Unsorted', asc: 'Ascending', desc: 'Descending' })[String(value)] ?? String(value), place: cellPlace },
        style: [],
        starter: { sort: 'none', place: 'middle' },
        parts: { 'root': 'Cell', 'button': 'Sort Button', 'nb-sort-icon': 'Sort Icon' }
    },
    'table-cell': {
        name: 'Table Cell',
        code: {
            class: 'NbTableComponent',
            notes: ['A column in another text style, e.g. `Code/Hint` for dates or weights, is its cells\' text set so in code, e.g. a class on the column\'s cells with that text style\'s `css` variables.', 'A row is as tall as its tallest cell: one holding a tag is taller than one of text.', PAGE_TABLE_NOTE],
            inputs: { content: 'What the cell holds: its `text`; a `tag`, e.g. a status, an `nb-tag size="small"` in the `td`, whose look the design swaps; or a spinner (`Loading`) across the row, which an infinite table shows after its rows while more load (`nbTableDataSource({ infinite: true })`), not a row of the app\'s own.', place: CELL_PLACE_INPUT }
        },
        page: 'Content',
        board: 'Table cells',
        symbol: { content: (value) => ({ tag: 'Tag', loading: 'Loading' })[String(value)] ?? '', place: cellPlace },
        style: [],
        starter: { content: 'text', place: 'middle' },
        parts: { 'root': 'Cell', 'nb-spinner': 'Spinner', '.spin-circle': 'Circle' },
        restyle: ['Text']
    },
    'tree-grid': {
        name: 'Tree Grid',
        page: 'Content',
        board: 'Tree grids',
        symbol: {},
        style: [],
        starter: {},
        parts: { 'root': 'Tree Grid', 'nb-card': 'Card', 'th': 'Header Cell', 'td': 'Cell', 'tr': 'Row', 'thead': 'Head', 'tbody': 'Rows' },
        relative: ['Header Cell', 'Cell']
    },
    'chat': {
        name: 'Chat',
        code: {
            inputs: { device: 'Its width: a chat takes its container\'s, and its messages wrap at it, as they do at a phone\'s.' },
            notes: [
                'A message\'s text wraps at the width its bubble is drawn at; in code a bubble grows to the room beside the avatar before its text wraps, or as wide as the theme\'s `chat-message-max-width` lets it, e.g. `75%`: draw a long message\'s bubble that wide, or set it to the width drawn. A conversation of `Chat Message` symbols in a frame is the chat\'s messages, in their order, `chat-message-gap` apart: 24 px, unless the theme sets it closer.',
                'Its height: a `size`, or its container\'s. Drawn shorter than its six messages, it shows those that fit, as code scrolls to the rest.'
            ]
        },
        page: 'Content',
        board: 'Chats',
        // At a phone's width its messages wrap, which a resized symbol's can't.
        symbol: { device: (value) => (value === 'phone' ? 'Phone' : '') },
        style: [],
        starter: { device: 'laptop' },
        wrapsAsDrawn: ['Message Bubble Content Text', 'Reply Bubble Content Text'],
        scrolls: 'Messages',
        parts: {
            'root': 'Chat',
            '.header': 'Header',
            '.reply': 'Reply',
            '.not-reply': 'Message',
            'nb-chat-avatar': '{parent} Avatar',
            '.message': '{parent} Bubble',
            'nb-chat-message-text': '{parent} Content',
            '.sender': '{parent} Sender',
            '.text': '{parent} Text',
            'nb-chat-form': 'Form'
        }
    },
    // A chat's message, for a design's own conversation: messages of their own widths, stacked in a frame.
    'chat-message': {
        name: 'Chat Message',
        code: {
            class: 'NbChatMessageComponent',
            inputs: {
                reply: 'The message is `reply`, the user\'s own, on the other side.',
                avatar: 'An `avatar` picture URL (`image`), or the `sender`\'s initials, its first two words\' first letters; other initials, e.g. for a name with a title, are `initials`.'
            },
            notes: [
                'A `<nb-chat-message>` in an `<nb-chat>`, with its `message`, `sender` and `date`: messages composed in a frame are the chat\'s, in their order, and a `Chat Form` under them is its `<nb-chat-form>`. Its bubble grows with its text up to `chat-message-max-width` of the chat\'s width, then wraps; a message drawn at the width its text wraps at matches that.'
            ]
        },
        page: 'Content',
        board: 'Chat messages',
        // A picture replaces the initials; its image layer takes an image override.
        symbol: { reply: (value) => (value ? 'Reply' : 'Message'), avatar: (value) => (value === 'image' ? 'Image' : '') },
        style: [],
        starter: { reply: false, avatar: 'initials' },
        wraps: ['Bubble Content Text'],
        parts: {
            'root': 'Message',
            'nb-chat-avatar': 'Avatar',
            '.message': 'Bubble',
            'nb-chat-message-text': '{parent} Content',
            '.sender': '{parent} Sender',
            '.text': '{parent} Text'
        }
    },
    // A chat's form, for a conversation a design composes of `Chat Message` symbols.
    'chat-form': {
        name: 'Chat Form',
        code: {
            class: 'NbChatFormComponent',
            notes: ['A `<nb-chat-form>` at the end of an `<nb-chat>`, under its messages, with `(send)`: it pads itself by `chat-padding` and has the chat\'s divider along its top. Its send button shows by default, `showButton`; `dropFiles` takes files dropped on it.']
        },
        page: 'Content',
        board: 'Chat forms',
        symbol: {},
        style: [],
        starter: {},
        parts: { root: 'Form' }
    },
    'markdown-viewer': {
        name: 'Markdown Viewer',
        code: {
            class: 'NbMarkdownViewerComponent',
            notes: ['A picture of its sample content, for how it looks: a design draws its own content in the kit\'s text styles, which `nb-markdown-viewer` renders Markdown in, headings, paragraphs and code as the theme\'s typography.']
        },
        page: 'Content',
        board: 'Markdown viewers',
        symbol: {},
        style: [],
        starter: {},
        picture: true,
        parts: { root: 'Markdown Viewer' }
    },
    'markdown-editor': {
        name: 'Markdown Editor',
        code: {
            class: 'NbMarkdownEditorComponent',
            notes: ['A picture of its sample content, for how it looks: a design draws an editor of its own content as a `Field/…/Textarea` under a row of ghost icon buttons for its toolbar, which code shows as `nb-markdown-editor`, its Markdown a form control\'s value, e.g. `[formControl]`.']
        },
        page: 'Content',
        board: 'Markdown editors',
        symbol: {},
        style: [],
        starter: {},
        picture: true,
        parts: { root: 'Markdown Editor' }
    },
    'qr-code': {
        name: 'QR Code',
        code: { notes: ['The code has a blank border two modules wide inside its size, which scanners need: a code drawn without one, e.g. a picture of your own in its `Image`, is `[options]="{ backgroundOptions: { margin: 0 } }"`, its size the drawn code\'s.'] },
        page: 'Content',
        board: 'QR codes',
        symbol: {},
        style: [],
        starter: {},
        uniqueParts: true,
        // Its code takes the size it's given, as the app's does its container's.
        scrolls: 'Canvas',
        parts: { root: 'QR Code' }
    },
    'chart': {
        name: 'Chart',
        code: {
            class: 'NbChartComponent',
            notes: ['Lyra\'s charts as Chart.js draws them in the kit\'s own theme, as shapes and texts, which a theme doesn\'t change: draw a design\'s charts with the `Chart Mark` styles, in a frame named `Chart`, and the check says what nb-chart takes for them.']
        },
        page: 'Content',
        board: 'Charts',
        symbol: {},
        style: [],
        starter: {},
        uniqueParts: true,
        parts: { root: 'Chart' }
    },
    // The marks a design draws its own charts with, in the theme's chart variables and the series' statuses.
    'chart-mark': {
        name: 'Chart Mark',
        code: {
            class: 'NbChartComponent',
            notes: [
                'A chart a design draws with Sketch\'s tools and these styles, e.g. bars in `Chart Mark/Bar/Primary` and a line, straight or curved, as a path in `Chart Mark/Line/Primary`, a border `chart-line-width` wide: in code an `nb-chart`, or `nb-line-chart`, `nb-bar-chart` or `nb-pie-chart`, whose series take their styles\' statuses, e.g. `status: \'primary\'` or `palette`.',
                'The styles follow the theme\'s `chart-*` variables, e.g. `chart-line-width`, `chart-point-radius`, `chart-bar-border-radius` and `chart-grid-width`, as nb-chart does: a design that draws a mark otherwise, e.g. a thinner line, sets that variable in the theme, or the chart\'s Chart.js options.',
                'Everything else a chart draws, e.g. a second scale, a band or a label at a point, is Chart.js\'s: `nb-chart`\'s `options` and `plugins`.'
            ],
            inputs: {
                mark: 'What it draws: a series\' `line`, a border for a path of any shape, or a `dashed` one, e.g. a target\'s or a forecast\'s, `NbChartSeries.dashed`, two pixels wide without points, the `area` under it (a line chart\'s `area`), a `bar`, a `point` (a line chart\'s `points`), a pie\'s `slice`, a `grid` line (`grid`), an `axis` line (`axes`), an axis\'s `label` or the legend\'s `text`.',
                status: 'The series\' status, the colour Chart.js draws it in: `NbChartSeries.status`, or `palette`; basic draws in the hint colour.'
            }
        },
        page: 'Content',
        board: 'Chart marks',
        symbol: { mark: (value) => title(String(value)) },
        // Each mark in each status a style and a starter of its own, e.g. Chart Mark/Bar/Success.
        style: ['mark', 'status'],
        starter: { mark: 'line', status: 'primary' },
        // Grid and axis lines, and points, as big as the theme draws them.
        sized: ['.grid', '.axis', '.point'],
        parts: { root: 'Mark' }
    },
    'audio': {
        name: 'Audio Player',
        code: {
            class: 'NbAudioComponent',
            inputs: { device: 'Its width: a player takes its container\'s, and below 24rem (384 px) it keeps play, the position and mute, as at a phone\'s.' },
            notes: ['Its times and position are the file\'s at `src`, where it starts at `startTime`: the times a design writes over the drawing, e.g. `47:12` of `1:58:04`, come from the app\'s own audio, which it needs to show them.']
        },
        page: 'Content',
        board: 'Audio players',
        // Narrower, it drops its volume and speed, which a resized symbol can't.
        symbol: { device: (value) => (value === 'phone' ? 'Phone' : '') },
        style: [],
        starter: { device: 'laptop' },
        uniqueParts: true,
        grows: ['Position'],
        relative: ['Slider Fill', 'Slider Fill 2'],
        floats: ['Slider Thumb'],
        parts: { 'root': 'Audio Player', '.position': 'Position', '.volume': 'Volume', '.speed': 'Speed' }
    },
    'video': {
        name: 'Video Player',
        code: {
            class: 'NbVideoComponent',
            inputs: { device: 'Its width: a player takes its container\'s, and below 30rem (480 px) it keeps play, the position and full screen, as at a phone\'s.' }
        },
        page: 'Content',
        board: 'Video players',
        // Narrower, it drops its volume, speed, quality and times, which a resized symbol can't.
        symbol: { device: (value) => (value === 'phone' ? 'Phone' : '') },
        style: [],
        starter: { device: 'laptop' },
        uniqueParts: true,
        parts: { root: 'Video Player' }
    }
}
