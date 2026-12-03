/* Lecture 05 – Microsoft PowerPoint */
(function () {
  const { Q, TAB, BTN, S } = Qh;
  const SLIDE = '[0.206,0.178,0.735,0.737]', PANE = '[0.005,0.17,0.1,0.15]', NOTES = '[0.725,0.94,0.05,0.03]', RIB = '[0.0,0.055,0.99,0.12]';
  const NEWSL = '[0.09,0.09,0.04,0.065]', LAYOUT = '[0.123,0.085,0.045,0.022]', FONT = '[0.17,0.085,0.15,0.06]', SHAPES_H = '[0.54,0.085,0.1,0.065]';
  const PIC = '[0.075,0.09,0.03,0.07]', SHP = '[0.2,0.09,0.03,0.07]', CHT = '[0.3,0.09,0.03,0.07]', VID = '[0.665,0.09,0.03,0.07]', AUD = '[0.69,0.09,0.03,0.07]', TBL = '[0.04,0.09,0.03,0.07]';
  const TRANS = '[0.03,0.085,0.6,0.06]';
  const q = [
    S('p01', 'What is Microsoft PowerPoint?', 'Presentation software used to create slideshows with text, images and multimedia', [
      ['A spreadsheet program', 'That is Excel.'],
      ['A word processor for letters', 'That is Word.'],
      ['An email program', 'That is Outlook.'],
      ['A file manager', 'That is File Explorer.']],
      'PowerPoint creates slideshows with text, images and multimedia.', 'ppt.Home > ~' + SLIDE + ' > =A slide: text, pictures and multimedia.'),
    S('p02', 'Which is a common use of PowerPoint?', 'Classroom lectures', [
      ['Calculating a budget with formulas', 'That is Excel.'],
      ['Mail merging letters', 'That is Word.'],
      ['Browsing the internet', 'That is a web browser.'],
      ['Sending email', 'That is an email program.']],
      'PowerPoint is used for business presentations, classroom lectures and product demonstrations.', 'ppt.Home > ~' + SLIDE + ' > =Lectures, business talks and product demos.'),
    Q('p03', 'The pane on the left that shows the slides in your presentation is the…', 'The Slides pane (thumbnails) displays the slides.', [
      ['Slides pane', 'ppt.Home > ~' + PANE + ' > =The Slides pane: thumbnails of every slide.'],
      ['Notes pane', 'ppt.Home > ~' + NOTES + ' > =The Notes pane is for speaker notes.', 'The Notes pane is for speaker notes.'],
      ['Ribbon', 'ppt.Home > ~' + RIB + ' > =The Ribbon holds the tabs.', 'The Ribbon holds the command tabs.'],
      ['Task bar', null, 'The Windows taskbar shows running programs.'],
      ['Status bar', null, 'The status bar shows slide numbers and zoom.']]),
    Q('p04', 'Which pane shows the text content of each slide?', 'The Outline pane shows the text content of every slide.', [
      ['Outline pane', 'ppt.View > [0.036,0.088,0.026,0.07] > =Outline View shows the text of each slide.'],
      ['Notes pane', 'ppt.Home > ~' + NOTES + ' > =The Notes pane holds speaker notes.', 'The Notes pane holds speaker notes.'],
      ['Slides pane', 'ppt.Home > ~' + PANE + ' > =The Slides pane shows thumbnails.', 'The Slides pane shows slide thumbnails.'],
      ['Font group', 'ppt.Home > ~' + FONT + ' > =The Font group formats text.', 'The Font group formats text.'],
      ['Animation pane', null, 'The Animation pane lists animations.']]),
    Q('p05', 'Which pane lets you add speaker notes?', 'The Notes pane lets you add speaker notes.', [
      ['Notes pane', 'ppt.Home > ' + NOTES + ' > =Click Notes and type your speaker notes.'],
      ['Outline pane', 'ppt.View > [0.036,0.088,0.026,0.07] > =The Outline shows slide text only.', 'The Outline pane shows slide text.'],
      ['Slides pane', 'ppt.Home > ~' + PANE + ' > =The Slides pane shows thumbnails.', 'The Slides pane shows thumbnails.'],
      ['Ribbon', null, 'The Ribbon holds commands.'],
      ['Slide Sorter', null, 'Slide Sorter rearranges slides.']]),
    S('p06', 'How do you create a new presentation?', 'Click New, then choose a template or a blank presentation', [
      ['Click Transitions, then Fade', 'Transitions add effects between slides.'],
      ['Click Insert, then Chart', 'Chart adds a chart to a slide.'],
      ['Click Review, then Spelling', 'Spelling checks text.'],
      ['Click View, then Zoom', 'Zoom changes the view.']],
      'Click New, then choose a template or start from a blank presentation.', 'ppt.Home > [0.008,0.045,0.017,0.028] > @p_new > =Choose Blank Presentation or a template.'),
    S('p07', 'Which is a way to add a new slide?', 'Click the New Slide button', [
      ['Press the Print button', 'Print sends slides to the printer.'],
      ['Click Notes', 'Notes opens the speaker notes pane.'],
      ['Click Zoom', 'Zoom only changes the view size.'],
      ['Click Spelling', 'Spelling checks text.']],
      'Click the New Slide button, right-click in the slides pane, then choose a slide layout.', 'ppt.Home > ' + NEWSL + ' > =New Slide adds a slide; you can pick its layout.'),
    S('p08', 'How do you add text to a slide?', 'Click in a text placeholder and type', [
      ['Press the Print button and type', 'Print does not add text.'],
      ['Click Transitions and type', 'Transitions are effects.'],
      ['Click Zoom and type', 'Zoom does not add text.'],
      ['Right-click the Ribbon and type', 'Typing goes into a placeholder or text box.']],
      'Click in a text placeholder, then type your text.', '@p_title > =Click “Click to add title” and type.'),
    S('p09', 'Which of these is a text formatting option?', 'Font, font size, colour, alignment, bullets and numbering', [
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Entrance, exit and emphasis', 'Those are animations.'],
      ['Slide size and background', 'Those are Design options.'],
      ['Handouts and notes pages', 'Those are printing options.']],
      'Text can be formatted with font, font size, colour, alignment, bullets and numbering.', 'ppt.Home > ' + FONT + ' > =The Font and Paragraph groups on the Home tab.'),
    TAB('p10', 'Which tab do you open to add a picture?', 'ppt', 'Insert', Qpic(), 'Insert tab → Pictures → select an image file.', 'Pictures button'),
    S('p11', 'How do you resize a picture on a slide?', 'Drag the corners or sides of the picture', [
      ['Press the Print button', 'Print does not resize pictures.'],
      ['Change the transition', 'Transitions do not change picture size.'],
      ['Use the Notes pane', 'Notes pane holds notes only.'],
      ['Press Slide Show', 'Slide Show starts the presentation.']],
      'Click and drag the corners or sides to resize.', 'ppt.Insert > ' + PIC + ' > =After inserting, drag the corner handles to resize.'),
    S('p12', 'What does the Crop button do?', 'Removes unwanted parts of a picture', [
      ['Makes the picture bigger', 'That is resizing.'],
      ['Adds an animation', 'Animations are on the Animations tab.'],
      ['Deletes the slide', 'Crop only trims the picture.'],
      ['Adds a shadow', 'Shadow is a picture effect.']],
      'Crop removes unwanted parts of a picture.', 'ppt.Insert > ' + PIC + ' > =Select the picture, then Crop trims its edges.'),
    TAB('p13', 'Which tab do you use to add a shape?', 'ppt', 'Insert', 'Shapes', 'Insert tab → Shapes → choose a shape and draw it on the slide.', 'Shapes button'),
    S('p14', 'Which of these is a shape formatting option?', 'Fill colour, outline colour and shape effects', [
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Notes and handouts', 'Those are printing options.'],
      ['Entrance and exit', 'Those are animation types.'],
      ['Slide Master and layouts', 'Those control templates.']],
      'Shapes can be formatted with fill colour, outline colour and shape effects.', 'ppt.Home > ' + SHAPES_H + ' > =Shape Fill, Shape Outline and Shape Effects.'),
    TAB('p15', 'Which tab do you use to add a chart?', 'ppt', 'Insert', 'Chart', 'Insert tab → Charts → choose a chart type.', 'Chart button'),
    TAB('p16', 'To add an audio or video file, which tab do you open?', 'ppt', 'Insert', 'Video > Audio', 'Insert tab → Audio or Video → select a media file.', 'Audio and Video buttons'),
    S('p17', 'What is the purpose of a transition?', 'To add a visual effect between slides', [
      ['To make an object move on a slide', 'That is an animation.'],
      ['To add speaker notes', 'That is the Notes pane.'],
      ['To change the font', 'That is text formatting.'],
      ['To print handouts', 'That is printing.']],
      'A transition is a visual effect that plays when you move from one slide to the next.', 'ppt.Transitions > ' + TRANS + ' > =Dissolve, fade, wipe, push…'),
    S('p18', 'Which of these is a transition effect?', 'Fade', [
      ['Bold', 'Bold is a font format.'],
      ['Crop', 'Crop trims pictures.'],
      ['Bullet', 'Bullets format lists.'],
      ['Hyperlink', 'A hyperlink is a link.']],
      'Transition options include dissolve, fade, wipe and push.', 'ppt.Transitions > Fade > =Fade is one of the transition effects.'),
    S('p19', 'How do you apply a transition?', 'Select a slide, open the Transitions tab, choose an effect', [
      ['Select an object, open the Animations tab', 'That applies an animation to an object.'],
      ['Open the Insert tab and click Pictures', 'That inserts a picture.'],
      ['Open the Review tab and click Spelling', 'That checks spelling.'],
      ['Open the View tab and click Zoom', 'That changes zoom.']],
      'Select a slide, go to the Transitions tab, then choose a transition effect.', 'ppt.Transitions > Fade > =Select the slide first, then choose the effect.'),
    S('p20', 'What is the purpose of an animation?', 'To add movement to text, shapes and other objects', [
      ['To add a visual effect between slides', 'That is a transition.'],
      ['To add notes for the presenter', 'That is the Notes pane.'],
      ['To print copies for the audience', 'That is a handout.'],
      ['To change the slide background', 'That is a Design option.']],
      'Animations add movement to text, shapes and other objects.', '@p_animgal > =Animations: Entrance, Emphasis and Exit effects.'),
    S('p21', 'Which are the types of animations in the lecture?', 'Entrance, exit and emphasis effects', [
      ['Dissolve, fade, wipe and push', 'Those are transitions.'],
      ['Bold, italic and underline', 'Those are font formats.'],
      ['Square, tight and through', 'Those are picture wrap options.'],
      ['Portrait and landscape', 'Those are page orientations.']],
      'Animation types: entrance, exit and emphasis effects.', '@p_animgal > =Entrance (green), Emphasis (orange/yellow) and Exit (red).'),
    S('p22', 'How do you apply an animation?', 'Select an object, open the Animations tab, choose an effect', [
      ['Select a slide, open the Transitions tab', 'That applies a transition to a slide.'],
      ['Open the File tab and click Print', 'That prints.'],
      ['Open the Insert tab and click Table', 'That adds a table.'],
      ['Right-click the slide pane and choose Delete', 'That deletes slides.']],
      'Select an object, go to the Animations tab, then choose an animation effect.', 'ppt.Animations > @p_animgal > =Pick an effect from the gallery.'),
    TAB('p23', 'Which tab holds the Transitions and effects gallery for moving between slides?', 'ppt', 'Transitions', 'Fade', 'The Transitions tab holds the effects between slides.', 'transition effects'),
    TAB('p24', 'Which tab holds the Animations gallery for objects?', 'ppt', 'Animations', 'Animation Pane', 'The Animations tab holds the animation effects.', 'animation effects'),
    S('p25', 'What are speaker notes for?', 'To give the presenter additional information', [
      ['To show text to the audience on the slide', 'Notes are not shown on the slide.'],
      ['To change the transition speed', 'Speed is set on the Transitions tab.'],
      ['To check spelling', 'Spelling is on the Review tab.'],
      ['To change the template', 'Templates are in Design.']],
      'Speaker notes provide additional information for the presenter. Click the Notes pane and type.', 'ppt.Home > ' + NOTES + ' > =Click the Notes pane and type your notes.'),
    S('p26', 'Which is good advice for delivering a presentation?', 'Practise, speak clearly and use eye contact', [
      ['Read every slide word by word with your back to the audience', 'Eye contact with the audience is important.'],
      ['Speak as fast as possible', 'Speak clearly and confidently.'],
      ['Avoid practising so you sound natural', 'You should practise your presentation.'],
      ['Never use gestures', 'Gestures help emphasize your points.']],
      'Practise, speak clearly and confidently, use eye contact and use gestures to emphasize points.', 'ppt.SlideShow > Beginning > =Practise with the slide show before the real talk.'),
    S('p27', 'What does Presenter View show?', 'Your presentation with speaker notes and a timer', [
      ['Only the slide thumbnails', 'Presenter View shows more than thumbnails.'],
      ['The printed handouts', 'Handouts are printed separately.'],
      ['The slide master', 'The Slide Master is in the View tab.'],
      ['Only the animation pane', 'Presenter View includes notes and a timer.']],
      'Presenter View lets you see the speaker notes and a timer while the audience sees only the slide.', 'ppt.SlideShow > Presenter > =“Use Presenter View” is on the Slide Show tab.'),
    TAB('p28', 'To start the slide show From Beginning or From Current Slide, which tab do you click?', 'ppt', 'SlideShow', 'Beginning > Current', 'Click the Slide Show tab and choose From Beginning or From Current Slide.', 'From Beginning button'),
    S('p29', 'Which of these is a printing handout option?', 'Outline, slides format and notes pages', [
      ['Fade, push and wipe', 'Those are transitions.'],
      ['Entrance and exit', 'Those are animations.'],
      ['Fill, outline and effects', 'Those are shape options.'],
      ['Bold, italic and underline', 'Those are font options.']],
      'Handouts can be printed in outline format, slides format or as notes pages.', '@p_print > =File › Print: choose full-page slides, notes pages or an outline.'),
    S('p30', 'What is the purpose of printing handouts?', 'To distribute printed copies of the presentation', [
      ['To add animation to the slides', 'That is the Animations tab.'],
      ['To start the slide show', 'That is the Slide Show tab.'],
      ['To change the slide size', 'That is a Design option.'],
      ['To record the presenter', 'That is the Record tab.']],
      'Handouts give your audience printed copies of your presentation.', '@p_print > =Print settings control what the audience receives.')
  ];
  function Qpic() { return 'Pictures'; }
  window.LECS['05'] = { id: '05', title: 'Microsoft PowerPoint', first: 'ppt.Home', questions: q };
})();
