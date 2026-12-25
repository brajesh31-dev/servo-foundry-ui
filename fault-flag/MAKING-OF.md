# Notice flag choreography

The component's open state is supplied by its application. SVG geometry consists of a fixed housing, the hinged mast and face, plus an independent plunger with lens. On open, the flag class rotates the whole pennant to its visible station, the indicator moves and the current severity selects a palette. Closing stows the assembly; the user action emits one dedicated dismissal event. It never changes the app condition itself.

The severity is also printed as text, and notice/warning and error use polite and assertive regions respectively. The visible native button and accessible status are the real interface. Unlike a timer-driven simulated alert, the flag remains open until application state or user dismissal changes it. Focus moves to the status after dismissal. See the independent flag example for two separate app notices that do not affect one another.
