/* Lecture 08 – extra questions so that every slide of "Advanced PowerPoint" is covered */
(function () {
  const S = (lv, ...a) => { const q = Qh.S(...a); q.d = lv; return q; };
  const L = window.LECS['08'];
  L.questions.push(
    S(1, 'b29', 'Which three groups of topics make up the Advanced PowerPoint lecture?', 'Animations and Effects, Customizing Master Slides, and Embedding Media', [
      ['PowerPoint Basics, Formatting Slides and Delivering Presentations', 'Those are the basic PowerPoint topics.'],
      ['Mail Merge, Templates and Indexes', 'Those are advanced Word topics.'],
      ['Advanced Formulas, Data Validation and Macros', 'Those are advanced Excel topics.'],
      ['Desktop, Start Menu and Taskbar', 'Those are Windows topics.']],
      'Content: Animations and Effects, Customizing Master Slides, Embedding Media.'),
    S(1, 'b30', 'Which animation type makes an object leave the slide?', 'Exit', [
      ['Entrance', 'Entrance brings the object onto the slide.'],
      ['Emphasis', 'Emphasis draws attention to an object that is already on the slide.'],
      ['Path', 'Path moves the object along a line.'],
      ['Morph', 'Morph is a transition between slides.']],
      'Exit animations make an object leave the slide.', 'ppt.Animations > ~[0.1,0.075,0.7,0.07] > =Exit effects make the object leave.'),
    S(1, 'b31', 'Which animation type draws attention to an object already on the slide, for example by making it pulse?', 'Emphasis', [
      ['Entrance', 'Entrance brings the object in.'],
      ['Exit', 'Exit makes the object leave.'],
      ['Path', 'Path moves the object along a line.'],
      ['Handout', 'A handout is a printed copy.']],
      'Emphasis effects draw attention to an object.'),
    S(2, 'b32', 'Which list shows all four animation types in the Advanced PowerPoint lecture?', 'Entrance, exit, emphasis and path animations', [
      ['Entrance, exit and emphasis only', 'The advanced lecture adds path animations.'],
      ['Dissolve, fade, wipe and push', 'Those are transitions.'],
      ['Click, mouse over, after previous and with previous', 'Those are trigger options.'],
      ['Audio, video, online content and handouts', 'Those are media and print items.']],
      'Types: entrance, exit, emphasis and path animations.'),
    S(2, 'b33', 'Which order creates an animation?', 'Select an object → Animations tab → choose an animation effect', [
      ['Animations tab → choose an effect → select an object', 'Select the object first.'],
      ['Select a slide → Transitions tab → choose a transition', 'That applies a transition.'],
      ['Select an object → Insert tab → choose an effect', 'Animations are on the Animations tab.'],
      ['Select an object → Design tab → choose a theme', 'That applies a theme.']],
      'Select an object, open the Animations tab and choose an effect.', 'ppt.Animations > ~[0.1,0.075,0.7,0.07] > =Pick Fade, Fly In, Zoom… from the gallery.'),
    S(2, 'b34', 'Which list shows the options for customizing an animation?', 'Speed, timing, trigger and sound effects', [
      ['Dissolve, fade, wipe and push', 'Those are transitions.'],
      ['Font, size, colour and alignment', 'Those are text formats.'],
      ['Backgrounds, headers, footers and placeholders', 'Those are master slide elements.'],
      ['Audio, video and online content', 'Those are media types.']],
      'Customise animations by speed, timing, trigger and sound effects.', 'ppt.Animations > @p_animpane > =The Animation Pane shows each effect with its timing.'),
    S(2, 'b35', 'What is the purpose of a motion path animation?', 'To define the path that an object will follow', [
      ['To switch between slides smoothly', 'That is a Morph transition.'],
      ['To make the object leave the slide', 'That is an exit animation.'],
      ['To start an animation on a click', 'That is a trigger.'],
      ['To add speaker notes', 'That is the Notes pane.']],
      'Motion paths define the path an object will follow.'),
    S(3, 'b36', 'Which order creates a motion path?', 'Select an object → Animations tab → choose a path animation → customize the path', [
      ['Customize the path → select an object → Animations tab → choose a path', 'Customise last.'],
      ['Select an object → Transitions tab → choose a path animation', 'Paths are on the Animations tab.'],
      ['Select a slide → Animations tab → choose a morph', 'Morph is a transition.'],
      ['Select an object → Insert tab → choose a path animation', 'Paths are on the Animations tab.']],
      'Select an object, open Animations, choose a path animation, customise the path.', 'ppt.Animations > @p_animgal > =Choose a path such as Lines, Arcs or Custom Path.'),
    S(1, 'b37', 'What does the trigger “On Click” do?', 'It starts the animation when you click', [
      ['It starts the animation when the previous one finishes', 'That is After Previous.'],
      ['It starts the animation at the same time as the previous one', 'That is With Previous.'],
      ['It starts the animation when the mouse moves over the object', 'That is Mouse Over.'],
      ['It prints the slide', 'Printing is not a trigger.']],
      'Click starts the animation when the presenter or an object is clicked.'),
    S(2, 'b38', 'Which trigger starts an animation when the mouse pointer moves over an object?', 'Mouse over', [
      ['Click', 'Click needs a click.'],
      ['After previous', 'That waits for the previous animation to finish.'],
      ['With previous', 'That starts at the same time as the previous animation.'],
      ['Duration', 'Duration is how long an animation lasts.']],
      'Mouse over starts an animation when the pointer is over the object.'),
    S(3, 'b39', 'Which trigger makes two animations play at the same time?', 'With previous', [
      ['After previous', 'After previous waits for the first one to finish.'],
      ['Click', 'Click needs a click for each one.'],
      ['Mouse over', 'Mouse over needs the pointer.'],
      ['Morph', 'Morph is a transition.']],
      'With previous starts an animation at the same time as the animation before it.'),
    S(2, 'b40', 'Which list shows the options for customizing transitions?', 'Speed, sound effects and duration', [
      ['Click, mouse over, after previous and with previous', 'Those are animation triggers.'],
      ['Entrance, exit, emphasis and path', 'Those are animation types.'],
      ['Backgrounds, headers, footers and placeholders', 'Those are master slide elements.'],
      ['Colors, fonts and backgrounds', 'Those are theme elements.']],
      'Customise transitions with speed, sound effects and duration.', 'ppt.Transitions > ~[0.62,0.075,0.3,0.07] > =Sound and Duration are on the right of the Transitions tab.'),
    S(2, 'b41', 'Which transition creates a smooth movement of objects from one slide to the next?', 'Morph', [
      ['Cut', 'Cut jumps to the next slide.'],
      ['Entrance', 'Entrance is an animation type.'],
      ['Handout', 'A handout is a printed copy.'],
      ['Path', 'Path is an animation type.']],
      'Morph creates smooth transitions between slides.', 'ppt.Transitions > Morph > =Morph moves matching objects smoothly from one slide to the next.'),
    S(3, 'b42', 'Which order uses a Morph transition?', 'Duplicate a slide → change the duplicate → apply Morph', [
      ['Apply Morph → duplicate a slide → change the duplicate', 'Morph is applied last.'],
      ['Change a slide → apply Fade → duplicate the slide', 'Fade is not Morph.'],
      ['Duplicate a slide → apply Morph → delete the duplicate', 'You must change the duplicate for Morph to show movement.'],
      ['Select an object → Animations tab → Morph', 'Morph is a transition on the Transitions tab.']],
      'Duplicate a slide, make changes to the duplicate, apply a Morph transition.', 'ppt.Transitions > Morph > =Apply Morph to the duplicate slide.'),
    S(1, 'b43', 'Which list shows the types of media you can embed in a slide?', 'Audio, video and online content', [
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Dissolve, fade and wipe', 'Those are transitions.'],
      ['Backgrounds, headers and footers', 'Those are master slide elements.'],
      ['Colors, fonts and backgrounds', 'Those are theme elements.']],
      'Media types: audio, video and online content.'),
    S(2, 'b44', 'Which order embeds audio?', 'Insert tab → Audio → choose a source', [
      ['Animations tab → Audio → choose a source', 'Audio is on the Insert tab.'],
      ['Insert tab → Video → choose a source', 'That embeds video.'],
      ['Transitions tab → Sound → choose a source', 'Sound there is for transitions.'],
      ['Design tab → Audio → choose a source', 'Audio is on the Insert tab.']],
      'Insert tab › Audio › choose a source.', 'ppt.Insert > Audio > =Choose Audio on My PC or Record Audio.'),
    S(2, 'b45', 'Which order embeds a video?', 'Insert tab → Video → choose a source', [
      ['Animations tab → Video → choose a source', 'Video is on the Insert tab.'],
      ['Insert tab → Audio → choose a source', 'That embeds audio.'],
      ['Home tab → Video → choose a source', 'Video is on the Insert tab.'],
      ['View tab → Video → choose a source', 'Video is on the Insert tab.']],
      'Insert tab › Video › choose a source.', 'ppt.Insert > Video > =Choose Video on My PC or Online Videos.'),
    S(3, 'b46', 'Which button embeds content from a website, such as a video clip?', 'Online Video', [
      ['Audio', 'Audio embeds sound.'],
      ['Pictures', 'Pictures inserts images.'],
      ['Shapes', 'Shapes draws shapes.'],
      ['Chart', 'Chart inserts a chart.']],
      'Insert tab → Online Video → search for and embed the content.', 'ppt.Insert > Video > =Online Videos lets you search for a video and embed it.'),
    S(1, 'b47', 'Which list shows the elements you can customise in a master slide?', 'Backgrounds, headers, footers and placeholders', [
      ['Speed, timing, trigger and sound effects', 'Those are animation options.'],
      ['Audio, video and online content', 'Those are media types.'],
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Currency, percentage and date', 'Those are Excel number formats.']],
      'Master slide elements: backgrounds, headers, footers, placeholders.', 'ppt.View > [0.138,0.088,0.026,0.07] > @p_master > =The Slide Master holds backgrounds, headers, footers and placeholders.'),
    S(1, 'b48', 'What is the benefit of using a master slide?', 'Elements stay consistent across the whole presentation', [
      ['It makes objects move', 'That is animation.'],
      ['It plays audio automatically', 'That is a media setting.'],
      ['It prints handouts', 'Handouts are printed from File › Print.'],
      ['It records a macro', 'Macros belong to Excel.']],
      'A master slide creates consistent elements across your presentation.'),
    S(3, 'b49', 'Which order opens the Slide Master?', 'View tab → Master → Slide Master', [
      ['Design tab → Master → Slide Master', 'Slide Master is on the View tab.'],
      ['Insert tab → Master → Slide Master', 'Slide Master is on the View tab.'],
      ['Home tab → Master → Slide Master', 'Slide Master is on the View tab.'],
      ['Slide Show tab → Master → Slide Master', 'Slide Master is on the View tab.']],
      'Go to the View tab, click Master and choose Slide Master.', 'ppt.View > [0.138,0.088,0.026,0.07] > @p_master > =The Slide Master view opens.'),
    S(3, 'b50', 'After customising the master slide, what is the next step to apply it?', 'Create new slides based on the master slide', [
      ['Delete the master slide', 'You need the master to base slides on.'],
      ['Print the handouts', 'Printing is not applying.'],
      ['Record a macro', 'Macros belong to Excel.'],
      ['Add a trigger', 'Triggers belong to animations.']],
      'Create new slides based on the master slide, then modify individual slides as needed.'),
    S(1, 'b51', 'What does a theme give a presentation?', 'A consistent look and feel', [
      ['Movement for objects', 'That is animation.'],
      ['Sound for slides', 'That is media.'],
      ['Printed copies', 'That is a handout.'],
      ['A list of keywords', 'That is an index in Word.']],
      'Themes apply a consistent look and feel: colours, fonts and backgrounds.'),
    S(3, 'b52', 'Which order customises a theme?', 'Design tab → choose a theme → customize the theme elements', [
      ['Customize the theme → Design tab → choose a theme', 'Choose the theme first.'],
      ['Animations tab → choose a theme → customize', 'Themes are on the Design tab.'],
      ['Insert tab → choose a theme → customize', 'Themes are on the Design tab.'],
      ['View tab → choose a theme → customize', 'Themes are on the Design tab.']],
      'Go to the Design tab, choose a theme, then customise its elements.', 'ppt.Design > ~[0.0,0.075,0.7,0.07] > =Choose a theme, then change Variants, colours and fonts.'),
    S(2, 'b53', 'Which three theme elements can you change?', 'Colors, fonts and backgrounds', [
      ['Speed, timing and trigger', 'Those are animation options.'],
      ['Audio, video and online content', 'Those are media types.'],
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Left, centre and right', 'Those are alignments.']],
      'Theme options: colours, fonts and backgrounds.'),
    S(3, 'b54', 'What is the difference between a theme and a master slide?', 'A theme sets colours, fonts and backgrounds; a master slide sets consistent elements such as headers, footers and placeholders', [
      ['A theme sets headers and footers; a master slide sets animations', 'That mixes the two.'],
      ['They are exactly the same', 'They do different jobs.'],
      ['A theme plays audio; a master slide plays video', 'Neither plays media.'],
      ['A theme prints handouts; a master slide records macros', 'Neither does that.']],
      'Themes: look and feel. Master slides: consistent elements and layouts across the presentation.'),
    S(4, 'b55', 'You want the school logo and the slide number on every slide. Which feature is made for that?', 'The Slide Master', [
      ['A Morph transition', 'Morph moves objects between two slides.'],
      ['A motion path', 'A path moves a single object.'],
      ['An exit animation', 'Exit makes an object leave.'],
      ['Online Video', 'That embeds video.']],
      'Put repeating elements in the Slide Master so that every slide shares them.'),
    S(4, 'b56', 'A diagram must slowly move across the slide from left to right. Which feature fits best?', 'A motion path animation', [
      ['A Morph transition between two slides', 'Morph acts between slides, not on one slide.'],
      ['An entrance animation only', 'Entrance only brings the object onto the slide.'],
      ['A slide master', 'The master stores consistent elements.'],
      ['Online Video', 'That embeds a video.']],
      'A motion path defines the path an object follows during the animation.'),
    S(4, 'b57', 'Which statement correctly separates After Previous from With Previous?', 'After Previous starts when the earlier animation finishes; With Previous starts at the same moment', [
      ['After Previous starts at the same moment; With Previous starts when the earlier animation finishes', 'The two are swapped.'],
      ['Both start only when you click', 'That is the Click trigger.'],
      ['After Previous starts when the mouse is over; With Previous starts on a click', 'That mixes other triggers.'],
      ['They are exactly the same', 'They start animations at different moments.']],
      'After Previous = one after another. With Previous = at the same time.')
  );
  window.FXMORE = Object.assign(window.FXMORE || {}, {
    b30: 'exitfx', b31: 'anim', b32: 'anim', b33: 'anim', b34: 'anim', b35: 'path', b36: 'path', b37: 'trigger', b38: 'trigger', b39: 'trigger', b40: 'transition', b41: 'morph', b42: 'morph',
    b43: 'media', b44: 'media', b45: 'media', b46: 'media', b47: 'master', b48: 'master', b49: 'master', b50: 'master', b51: 'theme2', b52: 'theme2', b53: 'theme2', b55: 'master', b56: 'path', b57: 'trigger'
  });
})();
