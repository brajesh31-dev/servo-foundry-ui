# Inspection Queue: an actual page index, not a progress animation

The physical rail and carriage represent a single bounded one-based page index. Four native buttons move to first, previous, next or last, and a row of up to five numbered plates gives direct choices. Unlike a countdown or progress indicator, the carriage does not move automatically, and the selected index changes only when the caller assigns it or the user explicitly chooses a page.

The original artwork is a schematic workshop rail with engraved first/last ends and a copper carriage. Its x coordinate is 44 + 372 × ((page−1)/(pages−1)), except one-page configuration uses zero fraction. This makes first coincide with the left mark and last with the right mark; the shape is a projection of the actual retained number, not an inferred completion percentage. Current page is also explicit numeric text and native aria-current="page", not only color.

## Finite page plate window

Pages is integer one through 500, default one. Page is integer 1..pages, invalid fallback one. Finite numbers round and clamp. The value property is an alias for page (there is no separate value attribute). The window function chooses min(5,pages) plates and centers the current index when possible, clamping the start against the actual first/last bounds. Thus page7 of12 displays 5,6,7,8,9; page1 of20 displays 1–5; page20 of20 displays 16–20. At one page both directional endpoint groups are disabled.

The native page buttons are rebuilt from the window and the current page has aria-current. A focused plate is restored if it survives a rebuilt window; otherwise focus moves to current plate where possible. Left/Right and Home/End on a focused nav button invoke actual previous/next/endpoint choices and then focus the current plate. Native Tab and Enter/Space are available. The navigation region has an accessible label. Disabled blocks all buttons, including direct numbered plates.

An accepted user transition sends exactly one composed input followed by change with {value,page,pages}. A no-op bound or current-choice command is silent. Programmatic changes synchronize navigation but do not emit events; when the total shrinks, the exposed page is clamped to the available range. The original raw page attribute may remain until explicitly reassigned, so a caller that wants permanent pruning can reassign the normalized page when totals change. Reset restores the first connected index bounded by current total.

## Content belongs to the application

This element is a navigator, not a fetching or persistence layer. It accepts no dataset and does not infer how many records a page contains; the caller provides the page count. In particular, it is intentionally not form-associated. No name field contributes to FormData and native form reset does not change its page. Applications explicitly update their own content and call reset where required.

The standalone gallery demonstration has seven local sample records and two records per page. It slices by (page−1)×pageSize after explicit change, so page4 correctly displays the final single record. The expanded [consumer example](examples/consumer.html) uses a different eleven-record fictional dataset, page-size changes, the same actual page state and explicit redraws after app writes. No endpoint, remote fetch or inspection action is connected.
