## Necessary pages

### MainMenu

no parameters. should hide like a drawer on narrow resolutions (activated by a hamburger icon in top left). can stay visible as a sidebar on wide resolutions.

- header that shows version, title, links to "about" page
- "new task" button
- list of saved filters. each is a link that opens a TaskList with that filter
- link to Settings page
- link to Tags page

### TaskList

parameters: filter

- shows a list of all the tasks that meet filter criteria
- each task in the list is a link to the SingleTaskView for that task
- a complete button on each task in the list opens EditCompletion for that task
- includes a collapsible widget to edit the currently applied filter configuration (which dynamically updates the tasks show in the task list to match the filter). this widget should include buttons to save the modified config to the current filter or as a new filter

### MultiTaskMetrics

parameters: filter

- show completion metrics for tasks that meet filter criteria
- shares the FilterControls widget with TaskList

### SingleTaskView

parameters: task id

- shows details of the task in question
- buttons to EditCompletion (create a new completion) and EditTask for the task
- shows list of completions for the task
- shows single task metrics for the task

### EditTask

parameters: task id (optional)

- edit an existing task if task id is given, otherwise create a new one
- should return to the previous page (refresh) on submit, or else render in a modal

### EditCompletion

parameters: task id, completion id (optional)

- edit an existing completion if completion id is given, otherwise create a new one
- should return to the previous page (refresh) on submit, or else render in a modal

### Settings

no parameters. will contain a form to configure app settings, but can be a placeholder for now

### About

no parameters. static page of mostly text. can be a placeholder for now

### Tags

no parameters. will contain a list of tags used in tasks, but can be a placeholder for now.

## Rendering strategy

on small screens (eg phones), each of these pages will take up the entire display. on wide screens, however, we can render multiple pages side-by-side, eg:

- show a TaskList on the left and a MultiTaskMetrics view for the same filter on the right
- keep the TaskList on the left while we open a SingleTaskView on the right
- show multiple TaskLists next to each other, each with a different filter

i would need to experiment with this a bit to nail down the right UX, but our routing framework should at least be able to render multiple "pages" side-by-side if the screen is wide enough.

