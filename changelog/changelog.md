# Change Log

## Unreleased
### Improved
* Lemmas 2 - 4
	* one more curve handle; the curve no longer bulges upward between handles
* Lemmas 20 - 21
	* colors that are easier to read and match other pages

## 2027-01-01 (1.1)
### Added
* Proposition 15
	* new model of how periods depend on major axes, as in Kepler's third law
* Proposition 6
	* parabola in the menu of curve shapes
### Improved
* Homepage
	* new animations show how the models work
* All lemmas and propositions
	* clearer book credits
* Lemmas 2 and 3
	* more accurate areas
* Lemma 6 and Proposition 1
	* clearer that some phrases can be clicked to change the diagram
* Propositions 1 and 2
	* fixed bug resulting in sliders that moved slower or faster than the mouse when the diagram was zoomed
* Propositions 6, 7, and 9 - 13
	* Q can be dragged smoothly along the orbit, rather than from point to point
* Proposition 7
	* fixed bug resulting in an error message and an empty graph in Corollary 1
* Proposition 12
	* corrected a misprint in the translation (QT², not AT²)
* Propositions 12 and 13, Glossary, and Conics
	* P can be dragged more smoothly
* Proposition 41
	* fixed bug resulting in missing text and a diagram that stopped updating, when switching tabs after dragging D low

## 2026-12-26 (Blue Version, 1.0)
### Added
* Proposition 6
	* menu of curve shapes
* Propositions 6, 7, and 9 - 13
	* option to hide the graph, which makes the diagram larger
* Propositions 6, 7, and 11
	* dashed line on the graph, marked ∞, where the estimated force is infinite
### Improved
* General
	* browser tabs show each page's subject
* Lemma 8
	* fixed bug resulting in incorrect area of curved triangle RACB, and incorrect ratios that use it
* Propositions 1 and 2
	* changes to A, velocity, and forces are kept when switching tabs or clicking links in the text
* Proposition 6
	* Q' always precedes P by Δt, so the sagitta is for a given time
	* graph shows distance from the force rather than distance along the arc
* Propositions 6 and 7
	* centrifugal force is plotted as negative
* Propositions 6 and 9
	* P can be dragged along more of the orbit when Δt is small
* Propositions 6, 7, and 9
	* graph uses a fixed force scale, so forces can be compared as the orbit changes

## 2026-10-08 (0.9.8)
### Improved
* Proposition 11
	* actual and estimated force use the same scale, and graph scales across a more limited range
* Proposition 12
	* graph scales across a more limited range
	* eccentricity adjustment is smoother and adjustable with H as well as A
* Proposition 13
	* fixed bug resulting in model occasionally not loading
* Glossary
	* latus rectum (parabola) shows components of the related calculation

## 2026-8-17 (0.9.7)
### Improved
* General
	* models load faster
### Added
* Proposition 10
	* video: 1st solution talk
* Proposition 13
	* submenu and diagram corresponding to application of proposition 6, corollary 5
* *Conics* reference
	* entry for III.48 (parabola)

## 2026-8-1 (0.9.6)
### Improved
* Proposition 10
	* graph assumes constant BC regardless of AC
### Added
* Proposition 12
	* submenu and diagram corresponding to application of proposition 6, corollary 5
* Glossary
	* entries for conjugate diameters (hyperbola), diameter (hyperbola), diameter (parabola), latus rectum (parabola)
* *Conics* reference
	* entry for III.48 (ellipse, __hyperbola__)

## 2026-7-12 (0.9.5)
### Improved
* Proposition 9
	* fixed bug where incorrect Δt was displayed
### Added
* Propositions 10, 11
	* submenu and diagram corresponding to application of proposition 6, corollary 5
* Glossary
	* entries for conjugate diameters (ellipse), diameter (ellipse), latus rectum, ordinate
* *Conics* reference
	* entry for I.21

## 2026-6-18 (0.9.4)
### Improved
* Lemmas 6, 7
	* fixed bug where B jumped upon initial drag
* Proposition 9
	* Q's range extends to P; actual and estimated plots converge
	* fixed bug where Q, when being dragged clockwise, could stick, then jump

## 2026-6-6 (0.9.3)
### Changed
* General
	* modified color palette so that propositions 1 and 2 are more consistent with other models
* Propositions 9 - 13
	* Δt shown

## 2026-5-27 (0.9.2)
### Improved
* Propositions 6, 7, 10, 11, 12, and 13
	* Q's range extends to P; actual and estimated plots converge

## 2026-5-20 (0.9.1)
### Improved
* Lemmas 2 and 3
	* rectangles beyond the first 4 drawn like the first 4
	* points consistently opaque
* Propositions 1 and 2
	* velocity vector labeled
	* path step no longer displayed
	* better label positions
* Proposition 1 Corollaries
	* diagrams display correctly on refresh
* Proposition 2 Corollaries
	* point C'' removed

## 2026-4-17 (Chartreuse Version, 0.9)
### Changed
* Colors are modified and more closely adhere to these groupings:
	* orbit and body
	* sun
	* other components given in the claim or problem
	* components used in the limit to calculate force
	* actual force
	* other components added for the proof or corollaries
	* supplemental components not found in the original diagrams
### Improved
* General
    * zoom persists across tabs
* Proposition 9
    * given angle highlighted
    * angles remain constant as P moves in accordance with the first solution

## 2026-3-25 (Magenta Version, 0.8)
### Improved
* General
	* fixed bug where reclicking tab did not update diagram
* Proposition 6
	* fixed bug of incorrect estimated force plot
* Proposition 11
	* fixed bug where changing eccentricity did not adjust foci
	* fixed graph when orbit is a circle
* Proposition 12
	* smoother eccentricity adjustment

## 2026-3-12 (0.7.1)
### Improved
* Proposition 13
	* fixed bug preventing proposition 13 from loading
* Propositions 7, 12, 13
	* more consistent color coding

## 2026-3-12 (Indigo Version, 0.7)
### Added
* Lemma 6 and beyond
	* added pinch-to-zoom support
### Improved
* Propositions 6 - 13
	* minor graph tweaks
* Proposition 13
	* eccentricity control integrated into the model with point A

## 2026-2-26 (Olive Version, 0.6)
### Improved
* Lemma 11
	* added highlights for "finite curvature", "sagittas", and "sagitta" 
* Proposition 6
	* sagitta is drawn to middle of chord when possible; info messge shown when not
	* clearer message when orbit is not allowed
* Proposition 7
	* clearer message when orbit is not allowed
* Proposition 12
    * graph changed to only show estimated and actual force
	* model restricted to hyperbolas
* Proposition 13
    * graph changed to only show estimated and actual force

## 2026-2-12 (SteelBlue Version, 0.5)
### Improved
* General
	* fixed bug where refresh could change diagram component visibility 
	* zoom centers on cursor
* Lemmas 6 - 11
	* Zoom added (only lemmas 2, 3, 4 lack zoom)
* Lemma 11
	* customized diagram for each tab / submenu
* Propositions 1 and 2
	* fixed issues with z-order, consistent radii colors, label colors, and lower-case italics

## 2026-1-11 (Silver Version, 0.4)
### Improved
* Proposition 6
	* minor bug fixes
* Propositions 10, 11
	* eccentricity control integrated into the model with point A

## 2025-12-17 (Green Version, 0.3)
### Improved
* General
	* browser refresh does not change tab or submenu state
	* higher contrast for highlightable text
 
## 2025-12-4 (MediumVioletRed Version, 0.2)
### Improved
* General
	* performance improvements
	* more consistent look and behavior across models

## 2025-11-17 (LightSalmon Version, 0.13861)
### Improved
* General
	* dropdown menu scrolls for short browser windows
* Lemmas 2, 3
	* curve manipulation made less twitchy
	* fixed checkbox response
* Propositions 1, 2
	*  zoom capability added
* Proposition 12
	* eccentricity slider de-emphasized
* Proposition 13
	* customized diagram for each tab / submenu
* Proposition 17
	* reported conics include circles

## 2025-10-28 (SkyBlue Version, 0.13860)
### Improved
* All models
	* model boundary shown with drop shadow 
	* fixed data not showing on narrow browser windows
	* more vertical space allotted to models on tall browser windows
* Lemma 4
	* reworked model to look and behave more like lemmas 2 and 3
		* all parallelogram widths are diminished rather than a random one being split
		* colors follow pattern set by lemmas 2 and 3
		* feedback given when figures are not monotonic
* Proposition 12
	* customized diagram for each tab / submenu
	* added missing text-diagram highlights
	* fractions changed from linear style to stacked

## 2025-9-30 (PaleGreen Version, 0.13859)
### Improved
* Proposition 6
	*  SP not shown before it's referenced
* Proposition 9
	* fixed highlighting of arc QPR
* Propositions 11, 12, 13
	* latus rectum shown only when text highlighted
* Propoition 13
	* corrected text
	* fractions changed from linear style to stacked
	* added link to the _Conics_

## 2025-9-15 (DarkGoldenRod Version, 0.13858)
### Improved
* Proposition 10
	* customized diagram for each tab / submenu
	* fixed Q getting stuck when P and Q straddle A
* Proposition 11
	* customized diagram for each tab / submenu
	* fixed point Q's range to include its initial position (fixes initial jumping issue)
	* fixed Q getting stuck when P and Q straddle A
* Proposition 17
	* most of orbit pq de-emphasized to declutter diagram and better match original diagram

## 2025-8-31 (Brown Version, 0.13854)
### Improved
* Lemmas 2, 3, 7, 8
	* lowercase labels are in italic to match original text
* Proposition 10
	* added missing QT highlight
* Proposition 12
	* removed hyperbola asymptotes
* Proposition 17
	* force dragger not "dropped" when past limit
	* customized diagram for each tab / submenu
	* perpendiculars and latus recta only shown when highlighted
	* left-hand side of equation does not break across lines
	* point q added 
* Proposition 17, Corollary 2
	* point p no longer drifts
	* force dragger stops at limit
### Removed
* Proposition 14
* Proposition 16
	* these propositions are removed until the interaction is redone


## 2025-8-16 (Yellow Version, 0.13851)
### Improved
* Proposition 12
	* eccentricity slider moves 1:1 with mouse at all zoom levels
* Proposition 17
	* Points R and P_v merged
	* removed hyperbola asymptotes
	* force slider constrained to keep path 𝑝𝑞 an ellipse
	* tangent perpendiculars made more visible
	* P_v and force sliders move 1:1 with mouse at all zoom levels
	* equation sequence aligned on equals sign
* Lemma 20
	* removed hyperbola asymptotes
	* eccentricity slider moves 1:1 with mouse at all zoom levels
	* lower case letters italicized

	* removed hyperbola asymptotes
* Proposition 41
	* diagram simplified by not displaying value of v_0


## 2025-7-31 (Purple Version, 0.13849)
### Improved
* Proposition 17
	* parabolas generated as well as ellipses and hyperbolas
	* fixed erroneous placement of H near eccentricity of 1
	* simplified diagram by not showing values for velocities, force, and latus recta
	* eccentricity and conic reported in table
* Lemma 20
	* eccentricity ranges from 0 to 1.5, to show circles, ellipses, parabolas, and hyperbolas
	* point D now manipulatable
	* customized diagram for each tab / submenu
	* fixed text and highlighting errors
* Proposition 41
    * fractions changed from linear style to stacked
	* added highlighting for angle KIN

    
## 2025-6-26 (Tan Version, 0.13660)
### Improved
* Lemmas 2, 3
    * cursor changes to crosshair for dragger manipulation
* Lemma 8, 9, 10
    * areas shaded
* Proposition 6
    * changed to Cohen translation
    * fixed link to Lemma 10
    * customized diagram for each tab / submenu
* Proposition 7
    * fixed highlighting in corollaries 2 and 3
    * fractions changed from linear style to stacked
* Proposition 9
    * fixed spike in graph of estimated force
* Proposition 11
    * fractions changed from linear style to stacked
* Propositions 12, 13
    * point P now manipulatable; φ removed
* Proposition 17
    * improved text-diagram highlighting

### Removed
* Proposition 15
    * proposition 15's model did not offer clear advantages for learning, so it was removed


## 2025-5-29 (Orange Version, 0.13657)
### Improved
* Multiple models
    * opacity tuned (some data text more readable; lines and curves more visible)
    * red color reassigned when not indicating invalid situations
* Lemma 11
    * dragger b takes priority except when B and b are at A
    * dragger b cannot be moved too far away from B
* Proposition 9
    * changed graph's estimated force to match other models
    * Q moved higher to match Newton's diagram
* Propositions 1, 2
    * changed force color to match other models

### Removed
* Addendums
    * addendums removed to focus on core content


## 2025-5-20 [0.13654]
### Improved
* All models
    * ratios shown using colon (not as fractions)
    * data shown in higher opacity (to be more readable); highlighted using background
    * data organized into tables
* Lemma 3
    * point F more visible
* Lemma 9
    * refined data section
* Lemma 10
    * customized diagram for each tab / submenu
    * data section refined
* Lemma 11
    * refined data section
    * proof and corollaries broken into submenus
    * changed to Cohen translation
* Proposition 7
    * customized diagram for each tab / submenu
* Proposition 9
    * customized diagram for each tab / submenu
    * graph changed to only show estimated and actual force
    * fractions changed from linear style to stacked
    * products expressed with ×, not x
* Proposition 10
    * graph changed to only show estimated and actual force
    * PF no longer extends past F
    * fractions changed from linear style to stacked
    * products expressed with ×, not x
* Proposition 11
    * PF no longer extends past F
    * fixed highlight for PC
    

## 2025-4-30 [0.13618]
### Improved
* Homepage
    * mission statement
* All models
    * more obvious adjustable partition between text and model
    * data areas easier to read
    * more precise and consistent use of crosshair to adjust points
* Lemmas 2, 3
    * fixed missing outline
    * point size consistent with other models
    * video tab diagram matches text tab diagram
* Lemmas 6, 7, 8
    * point D adjustable
* Lemma 6
    * proof shows rectilinear angle
* Lemma 7
    * fixed point b overshooting point d
    * line bd doesn't extend past b
* Lemma 8
    * fixed phantom line Ar
    * point φ functionality merged into point R, with reasonable boundaries
* Lemma 9
    * claim tab shows only claim elements
    * proof tab's unlabled adjustable point combined with point g
* Lemma 10
    * fixed proof's diagram tilt
* Propositions 1, 2
    * alterating colors used on all tabs to distinguish area segments
    * point opacities fixed
* Proposition 6
    * graph text highlighting fixed
* Proposition 7
    * point P given full range of orbit
    * corollary 2 point R adjustable
* Proposition 11
    * graph changed to only show estimated and actual force
* Misc
    * various text tweaks such as adding links and adding corollary submenus


### Removed
* Book 3 Lemma 5
    * lemma 5's model did not offer clear advantages for learning, so it was removed
* Book 1 references in "Current Content" widget
    * unneeded as all models are from Book 1


## 2025-3-16 [0.13493]
### Improved (partial list)
* All models
    * crosshairs indicate when over draggable point
    * values use mono font so they don't jitter when changing
* Lemma 6
    * proof tab: message responds to rectilinear angle reaching to / receding from B
    * diagram extends arc and tangent to the left of A
* Lemma 7
    * B can reach A
    * expanded and color-coded data emphasizes Newton's microscope and limit
    * diagram extends arc and tangent to the left of A
* Lemma 8
    * B can reach A
    * expanded and color-coded data emphasizes Newton's microscope and limit
    * diagram extends arc and tangent to the left of A
* Proposition 1
    * fixed bugs related to time reaching and receding from its maximum
    * fixed bugs concerning proof tab highlights not working in some situations
* Proposition 7
    * graph simplified for core users, while retaining advanced graph for addendum
    * unused line PK removed
### Added
* Homepage
    * added explanation of translations used

 
## 2025-2-14 [0.13350]
### Improved
* Homepage
    * models accessible without scrolling (except on narrow screens)
    * accessibility metadata
* Lemmas 2 and 3
    * non-monotonic curves allowed for improved interaction, with rectangles applied to largest monotonic region
* Lemma 7, proof tab
    * greater rectilinear angle range
    * fixed B being being able to pass rectilinear angle
* Proposition 6
    * graph vertical scale always 0 to 100% to better convey minimal force changes
* Proposition 7
    * more text syncs with model
* Models (general)
    * text-model partition placement persists across models and behaves when browser resized
    * where appropriate, tabs renamed "Problem [n]" and "Solution(s)"


## 2025-1-8 [0.13169]
### Improved
* Homepage
    * updated and expanded Usage Tips
    * added resource references, legal section, feedback link, and tip jar
* Lemmas 2 through 10
    * point rendering consistent with later models
* Lemmas 2, 3
    * lowest curve dragger constrained vertically so as to not create inscribed rectangle, as Newton implies
    * curve handles moved so as to not be confused with intersection points
 
## 2024-12-13 [0.13123]

### Improved
* Proposition 6
    * graph shows convergence of estimated and actual force
    * dragger priority now Q > P > orbit
    * reported values moved from model and graph to separate data section
    * removed option for constant chord length because it complicated more than it helped
    * better graph labels
    * unused model components removed from proof and corollaries
    * fixed circle highlight
* Lemma 8
    * fixed inconsistent proof-then-video vs video-then-proof behavior
    * keeps RD parallel to original RD for more intuitive interpretation
### Added
* "What's New" link on home page
