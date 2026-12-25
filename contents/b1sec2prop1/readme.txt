Propositions 1 and 2
====================

Both propositions use the code in this folder. Proposition 2 changes some of
the settings in b1sec2prop2/js/sconf-addon.js. After a change here, look at
both pages.

The body starts at A and moves uniformly for a time step Δt. At B a force
toward S changes its velocity at once, and it moves uniformly to C, and so on.
The reader can drag A, the velocity, the tips of the forces and two sliders:
the time and Δt.


The files, in the order in which they are loaded (see lemma-conf.js)

    sconf.js              settings: the book's picture, sizes, the model's
                          constants
    captured-states.js    what the diagram shows when the reader clicks a link
                          in the text or opens a tab
    topic-colors.js       colors of the shapes and of the words about them
    points-and-lines.js   which points, lines and polygons there are, in which
                          tabs and at which time they show

    study-model.js        the time, and the positions of the points
    solves-path.js        the body's path and the forces

    media-model.js        the order in which everything is drawn
    draws-path.js         the triangles, the forces and the path
    shows-shapes.js       shows and hides the shapes of points-and-lines.js
    main-legend.js        the table of corollary 1

    sliders.js            the sliders of the time and of Δt
    drag-handlers.js      dragging A, the velocity and the forces


What happens when the reader does something

    drags the time slider     The path stays the same. media_upcreate draws
                              the diagram for the new time.
    drags anything else       model_upcreate finds the path again, then
                              media_upcreate draws the diagram.
    clicks a link or a tab    The link's captured state is copied to the
                              registry rg, then the same as in dragging.
                              It sets the time and Δt. What the reader has
                              dragged stays: A, the velocity, the forces and
                              the diagram as a whole.


"doc/Decoration Visibility Mainly P1.txt" tells how to change when a shape
shows.
