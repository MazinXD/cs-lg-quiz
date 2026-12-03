/* Lecture 08 – Advanced Microsoft PowerPoint */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const VID = '[0.665,0.09,0.03,0.07]', AUD = '[0.69,0.09,0.03,0.07]', SMASTER = '[0.138,0.088,0.026,0.07]';
  const THEMES = '[0.03,0.085,0.6,0.07]', VARIANTS = '[0.64,0.085,0.17,0.07]', TRANS = '[0.03,0.085,0.6,0.06]';
  const q = [
    S('b01', 'What is the purpose of animations and effects?', 'To add visual interest and engagement to a presentation', [
      ['To check spelling', 'That is the Review tab.'],
      ['To print handouts', 'That is File › Print.'],
      ['To reduce the file size', 'Animations do not reduce file size.'],
      ['To protect the file', 'Protection is a File setting.']],
      'Animations add visual interest and engagement.', '@p_animgal > =Animations make slides more interesting.'),
    S('b02', 'Which are the types of animations?', 'Entrance, exit, emphasis and path animations', [
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Bold, italic and underline', 'Those are font formats.'],
      ['Square, tight and through', 'Those are picture wrap options.'],
      ['Portrait and landscape', 'Those are page orientations.']],
      'Types: entrance, exit, emphasis effects and path animations.', '@p_animgal > =Entrance, Emphasis, Exit and Motion Paths.'),
    S('b03', 'How do you create an animation?', 'Select an object → Animations tab → choose an animation effect', [
      ['Select a slide → Transitions tab → choose an effect', 'That creates a transition.'],
      ['Select text → Insert tab → Pictures', 'That inserts a picture.'],
      ['Select a slide → View tab → Slide Master', 'That opens the master.'],
      ['Select an object → Review tab → Spelling', 'That checks spelling.']],
      'Select an object, go to the Animations tab, then choose an animation effect.', 'ppt.Animations > @p_animgal > =Choose an effect from the gallery.'),
    TAB('b04', 'Which tab holds the animation effects gallery?', 'ppt', 'Animations', 'Animation Pane', 'The Animations tab holds the effects and the Animation Pane.', 'animation effects'),
    S('b05', 'Which are options for customising an animation?', 'Speed, timing, trigger and sound effects', [
      ['Header, footer and page number', 'Those are page items.'],
      ['Slide size and orientation', 'Those are Design options.'],
      ['Fill, outline and effects', 'Those are shape options.'],
      ['Outline, slides and notes pages', 'Those are print options.']],
      'You can customise the speed, timing, trigger and sound effects of an animation.', '@p_animpane > =Timing group: Start, Duration, Delay.'),
    S('b06', 'What is a motion path?', 'A path that defines how an object moves across the slide', [
      ['A transition between slides', 'That is a transition.'],
      ['The folder where the file is saved', 'That is a file path.'],
      ['A line that connects two slides', 'Not a PowerPoint feature.'],
      ['A style for text', 'Not a text style.']],
      'A motion path defines the path an object follows.', '@p_animgal > =Motion Paths are at the bottom of the gallery.'),
    S('b07', 'How do you create a motion path?', 'Select an object → Animations tab → choose a path animation → customise the path', [
      ['Select a slide → Transitions → Morph', 'That is a morph transition.'],
      ['Select an object → Insert → Shapes', 'That adds a shape.'],
      ['Select a slide → Design → Variants', 'That changes the theme variant.'],
      ['Select an object → Review → Comment', 'That adds a comment.']],
      'Select an object, go to the Animations tab, choose a path animation and customise the path.', 'ppt.Animations > @p_animgal > =Scroll to Motion Paths and choose one.'),
    S('b08', 'What is a trigger?', 'An event that starts an animation', [
      ['A button that prints the slide', 'Not a trigger.'],
      ['A type of transition', 'Not a transition.'],
      ['A font style', 'Not a font.'],
      ['The name of a theme', 'Not a theme.']],
      'A trigger starts an animation based on an event.', '@p_animpane > =Start: On Click, With Previous, After Previous.'),
    S('b09', 'Which of these is a trigger option?', 'Click, mouse over, after previous animation, with previous animation', [
      ['Fade, push, wipe', 'Those are transition effects.'],
      ['Entrance, exit, emphasis', 'Those are animation types.'],
      ['Bold, italic, underline', 'Those are font formats.'],
      ['Square, tight, through', 'Those are wrap options.']],
      'Trigger options: click, mouse over, after previous animation, with previous animation.', '@p_animpane > =Start: On Click / With Previous / After Previous.'),
    S('b10', 'What does “After Previous” mean?', 'The animation starts automatically when the previous one finishes', [
      ['It starts at the same moment as the previous one', 'That is “With Previous”.'],
      ['It starts when you click the mouse', 'That is “On Click”.'],
      ['It starts only when the mouse is over the object', 'That is “Mouse over”.'],
      ['It never starts', 'It does start.']],
      'After Previous starts when the previous animation finishes; With Previous starts at the same time.', '@p_animpane > =Compare Start: After Previous vs With Previous.'),
    S('b11', 'Which are options for customising transitions?', 'Speed, sound effects and duration', [
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Fill, outline and effects', 'Those are shape options.'],
      ['Colors, fonts and backgrounds', 'Those are theme elements.'],
      ['Headers, footers and placeholders', 'Those are master slide elements.']],
      'You can customise the speed, sound effects and duration of a transition.', 'ppt.Transitions > Duration > =Sound and Duration are in the Timing group.'),
    S('b12', 'What does a Morph transition create?', 'A smooth transition between slides', [
      ['A path for an object', 'That is a motion path.'],
      ['A new theme', 'That is in Design.'],
      ['A speaker note', 'That is the Notes pane.'],
      ['A printed handout', 'That is in Print.']],
      'Morph creates smooth transitions between slides.', 'ppt.Transitions > Morph > =Morph animates differences between two similar slides.'),
    S('b13', 'What are the steps to use a Morph transition?', 'Duplicate a slide → change the duplicate → apply Morph', [
      ['Insert a video → play it → apply Morph', 'Not the steps.'],
      ['Open Slide Master → edit → apply Morph', 'Not the steps.'],
      ['Print the slide → scan it → apply Morph', 'Not the steps.'],
      ['Apply Morph → duplicate the slide → delete the original', 'Morph needs the changed duplicate.']],
      'Duplicate a slide, make changes to the duplicate, then apply the Morph transition.', 'ppt.Transitions > Morph > =Apply it to the changed duplicate.'),
    S('b14', 'Which are types of media you can embed?', 'Audio, video and online content', [
      ['Tables, charts and shapes', 'Those are other objects.'],
      ['Header, footer and notes', 'Those are page items.'],
      ['Themes, variants and backgrounds', 'Those are Design items.'],
      ['Slides, handouts and outlines', 'Those are print items.']],
      'Types of media: audio, video and online content.', 'ppt.Insert > ' + VID + ' > =Insert tab → Media group: Video, Audio, Screen Recording.'),
    TAB('b15', 'Which tab do you open to embed audio?', 'ppt', 'Insert', 'Audio', 'Insert tab → Audio → choose a source.', 'Audio button'),
    TAB('b16', 'Which tab do you open to embed video?', 'ppt', 'Insert', 'Video', 'Insert tab → Video → choose a source.', 'Video button'),
    S('b17', 'How do you embed online content?', 'Insert tab → Online Video → search for and embed the content', [
      ['Transitions tab → Online Video', 'Transitions has no Online Video button.'],
      ['Design tab → Online Video', 'Design has no Online Video button.'],
      ['Review tab → Online Video', 'Review has no Online Video button.'],
      ['View tab → Online Video', 'View has no Online Video button.']],
      'Insert tab → Online Video → search for and embed the content.', 'ppt.Insert > ' + VID + ' > =Insert › Video › Online Video…'),
    S('b18', 'What is the purpose of a master slide?', 'To create consistent elements across the presentation', [
      ['To add movement to objects', 'That is an animation.'],
      ['To play audio', 'That is media.'],
      ['To print notes', 'That is printing.'],
      ['To check spelling', 'That is Review.']],
      'A master slide keeps backgrounds, headers, footers and placeholders consistent.', '@p_master > =Slide Master: change it once, every slide follows.'),
    S('b19', 'Which elements can you customise in a master slide?', 'Backgrounds, headers, footers and placeholders', [
      ['Entrance, exit and path animations', 'Those are animation types.'],
      ['Audio, video and online content', 'Those are media.'],
      ['Speed, sound and duration', 'Those are transition options.'],
      ['Click, mouse over and previous', 'Those are triggers.']],
      'Master slide elements: backgrounds, headers, footers and placeholders.', '@p_master > =The placeholders, footer fields and background.'),
    S('b20', 'How do you open the Slide Master?', 'View tab → Master → Slide Master', [
      ['Insert tab → Slide Master', 'Not on Insert.'],
      ['Design tab → Slide Master', 'Not on Design.'],
      ['Review tab → Slide Master', 'Not on Review.'],
      ['Animations tab → Slide Master', 'Not on Animations.']],
      'Go to the View tab, click Master and choose Slide Master, then customise it.', 'ppt.View > ' + SMASTER + ' > @p_master > =Customise the master slide.'),
    TAB('b21', 'Which tab holds the Slide Master button?', 'ppt', 'View', SMASTER, 'The View tab → Master Views → Slide Master.', 'Slide Master button'),
    S('b22', 'How do you apply a master slide?', 'Create new slides based on it, then modify individual slides as needed', [
      ['Print it and scan it', 'Not a method.'],
      ['Delete all other slides', 'Not needed.'],
      ['Apply a Morph transition', 'Not related.'],
      ['Insert an online video', 'Not related.']],
      'Create new slides based on the master slide, then modify individual slides as needed.', 'ppt.Home > [0.09,0.09,0.04,0.065] > =New slides automatically use the master design.'),
    S('b23', 'What does a theme apply?', 'A consistent look and feel to the presentation', [
      ['Movement to objects', 'That is animation.'],
      ['Effects between slides', 'That is a transition.'],
      ['Notes for the presenter', 'Those are speaker notes.'],
      ['Audio to the slides', 'That is media.']],
      'Themes give the presentation a consistent look and feel.', 'ppt.Design > ' + THEMES + ' > =Choose a theme from the gallery.'),
    S('b24', 'Which are theme options?', 'Colors, fonts and backgrounds', [
      ['Click, mouse over and previous', 'Those are triggers.'],
      ['Speed, sound and duration', 'Those are transition options.'],
      ['Entrance, exit and emphasis', 'Those are animation types.'],
      ['Audio, video and online', 'Those are media types.']],
      'Theme options: colours, fonts and backgrounds.', 'ppt.Design > ' + VARIANTS + ' > =Variants: colours, fonts, effects and background styles.'),
    S('b25', 'How do you customise a theme?', 'Design tab → choose a theme → customise the theme elements', [
      ['Insert tab → choose a theme', 'Themes are on the Design tab.'],
      ['Animations tab → choose a theme', 'Themes are on the Design tab.'],
      ['Transitions tab → choose a theme', 'Themes are on the Design tab.'],
      ['Review tab → choose a theme', 'Themes are on the Design tab.']],
      'Go to the Design tab, choose a theme, then customise the theme elements.', 'ppt.Design > ' + THEMES + ' > ' + VARIANTS + ' > =Pick a theme then adjust its variants.'),
    TAB('b26', 'Which tab holds the Themes gallery?', 'ppt', 'Design', THEMES, 'The Design tab holds Themes and Variants.', 'Themes gallery'),
    S('b27', 'What is the difference between a transition and an animation?', 'A transition happens between slides; an animation moves objects on a slide', [
      ['A transition moves objects on a slide; an animation happens between slides', 'It is the other way round.'],
      ['They are exactly the same', 'They are different features.'],
      ['A transition plays audio; an animation plays video', 'Not correct.'],
      ['A transition prints; an animation saves', 'Not correct.']],
      'Transitions are effects between slides; animations add movement to objects on a slide.', 'ppt.Transitions > Fade > ppt.Animations > =Transitions are between slides, animations are on a slide.'),
    S('b28', 'Which item is NOT part of the lecture’s “Embedding Media” list?', 'Slide Master', [
      ['Audio', 'Audio is embedded media.'],
      ['Video', 'Video is embedded media.'],
      ['Online content', 'Online content is embedded media.'],
      ['—', 'Choose the one that is not media.']],
      'Media types are audio, video and online content. The Slide Master is a design tool, not media.', 'ppt.View > ' + SMASTER + ' > =Slide Master belongs to Master Views, not media.')
  ];
  // option 4 of b28 is a filler: replace with a real distractor
  q[27].opts[4] = { t: 'Screen recording', ok: false, demo: ['=Screen Recording is also media you can insert.'], res: 'Screen recording is media you can insert.' };
  window.LECS['08'] = { id: '08', title: 'Advanced PowerPoint', first: 'ppt.Home', questions: q };
})();
