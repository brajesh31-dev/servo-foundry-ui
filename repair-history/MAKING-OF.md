# A rewind/advance tape window

Two native buttons are represented by linked reels. Their motion accompanies an actual successful index move. The active record text is rendered literally on a paper-like tape and the count marks the exact position. At both history boundaries the appropriate control disables; if an activated button reaches its boundary, focus shifts to the remaining usable button.

The actual history is an array of up to 32 bounded strings and a clamped index. A caller record after undo replaces the future portion and advances to the newly appended record. Adjacent duplicates are omitted. Model getters return new arrays to prevent accidental shared mutable state. The consumer example displays the entire branch in ordinary text, making deletion of the future observable rather than just disabling a graphic. The wheel animation never modifies the actual history; preferences and focus operate on the same underlying data.
