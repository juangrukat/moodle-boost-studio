/**
 * Deep structural Mustache template overrides for all LMS & style presets.
 * 100% real Moodle 5.3+ Mustache contract:
 *  - Includes {{> theme_boost/head }}, <body {{{ bodyattributes }}}>,
 *    {{{ output.standard_top_of_body_html }}}, {{{ output.full_header }}},
 *    {{{ output.main_content }}}, {{{ courseindex }}}, {{{ sidepreblocks }}},
 *    {{> theme_boost/footer }}, {{{ output.standard_after_main_region_html }}},
 *    and Moodle's {{#js}} drawer/loader bootstrap.
 *  - Uses the Studio's Lucide SVG pack via {{#pix}} lucide/<name>, core {{/pix}},
 *    which the exporter automatically bundles into <slug>/pix_core/lucide/<name>.svg!
 */

const MOODLE_DRAWER_JS = `{{#js}}
M.util.js_pending('theme_boost/loader');
require(['theme_boost/loader', 'theme_boost/drawer'], function(Loader, Drawer) {
    Drawer.init();
    M.util.js_complete('theme_boost/loader');
});
{{/js}}`;

export const CANVAS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Canvas LMS Global Left Icon Rail + Course Nav + To-Do Stream
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex min-vh-100 canvas-shell">
    {{{ output.standard_top_of_body_html }}}

    <!-- Canvas Global Navigation Vertical Icon Rail -->
    <aside class="canvas-global-rail d-flex flex-column align-items-center py-3 gap-1" aria-label="Global navigation">
        <a href="{{{ config.homeurl }}}" class="canvas-rail-logo mb-2 text-decoration-none fw-bold text-white" title="{{sitename}}">
            M
        </a>
        <a href="{{{ config.wwwroot }}}/user/profile.php" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/user, core, Account {{/pix}}</span>
            <span class="canvas-rail-label">Account</span>
        </a>
        <a href="{{{ config.wwwroot }}}/my/" class="canvas-rail-item text-decoration-none active">
            <span class="canvas-rail-icon">{{#pix}} lucide/dashboard, core, Dashboard {{/pix}}</span>
            <span class="canvas-rail-label">Dashboard</span>
        </a>
        <a href="{{{ config.wwwroot }}}/my/courses.php" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/book, core, Courses {{/pix}}</span>
            <span class="canvas-rail-label">Courses</span>
        </a>
        <a href="{{{ config.wwwroot }}}/calendar/view.php" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/calendar, core, Calendar {{/pix}}</span>
            <span class="canvas-rail-label">Calendar</span>
        </a>
        <a href="{{{ config.wwwroot }}}/message/index.php" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/inbox, core, Inbox {{/pix}}</span>
            <span class="canvas-rail-label">Inbox</span>
        </a>
        <a href="{{{ config.wwwroot }}}/admin/search.php" class="canvas-rail-item text-decoration-none mt-auto">
            <span class="canvas-rail-icon">{{#pix}} lucide/settings, core, Admin {{/pix}}</span>
            <span class="canvas-rail-label">Admin</span>
        </a>
    </aside>

    <!-- Main Canvas Column -->
    <div class="d-flex flex-column flex-grow-1 min-w-0">
        <!-- Slim Canvas Breadcrumb & Utility Bar -->
        <header class="canvas-topbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-2 small">
                <span class="text-danger d-inline-flex">{{#pix}} lucide/menu, core, Menu {{/pix}}</span>
                <span class="fw-semibold">{{{ sitename }}}</span>
            </div>
            <div class="d-flex align-items-center gap-2">
                {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
                {{{ output.edit_switch }}}
                {{#output.navbar_plugin_output}}{{{ . }}}{{/output.navbar_plugin_output}}
                {{#usermenu}}
                    <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                        {{> core/user_menu }}
                    </div>
                {{/usermenu}}
            </div>
        </header>

        <div id="page" data-region="mainpage" class="drawers d-flex flex-grow-1">
            {{#courseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left studio-drawer-static border-end p-3 d-none d-lg-block" aria-label="Course Navigation">
                    {{{ courseindex }}}
                </aside>
            {{/courseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-3">
                    {{#secondarymoremenu}}
                        <div class="secondary-navigation d-print-none border-bottom mb-3">
                            {{> core/secondarymoremenu}}
                        </div>
                    {{/secondarymoremenu}}
                    {{{ output.full_header }}}
                    <div id="page-content" class="pb-3 d-print-block">
                        <div id="region-main-box">
                            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                                {{{ output.course_content_header }}}
                                {{{ output.main_content }}}
                                {{{ output.activity_navigation }}}
                                {{{ output.course_content_footer }}}
                            </section>
                        </div>
                    </div>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>

            {{#hasblocks}}
                <aside id="theme_boost-drawers-blocks" class="drawer drawer-right studio-drawer-static border-start p-3 d-none d-xl-block" aria-label="To Do">
                    <div class="fw-bold small border-bottom pb-2 mb-3 d-flex align-items-center gap-2">
                        {{#pix}} lucide/clipboard-check, core {{/pix}}
                        <span>To Do</span>
                    </div>
                    {{{ addblockbutton }}}
                    {{{ sidepreblocks }}}
                </aside>
            {{/hasblocks}}
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — Authentic Canvas Course Card with 4 Bottom Action Icons
}}
<div class="card dashboard-card course-card h-100 overflow-hidden" data-region="course-content" data-course-id="{{{id}}}">
    <div class="p-3 text-white d-flex justify-content-end align-items-start" style="min-height: 120px; background: {{#courseimage}}url('{{{courseimage}}}') center/cover no-repeat{{/courseimage}}{{^courseimage}}{{{bannerbg}}}{{/courseimage}};">
        <span class="badge bg-dark bg-opacity-50">{{#coursecategory}}{{{.}}}{{/coursecategory}}{{^coursecategory}}{{category}}{{/coursecategory}}</span>
    </div>
    <div class="card-body d-flex flex-column p-3">
        <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#course-{{id}}{{/viewurl}}" class="fw-bold text-decoration-none mb-1">{{{fullname}}}</a>
        <div class="small text-body-secondary mb-3 flex-grow-1">{{#instructor}}{{.}} · {{/instructor}}{{shortname}}</div>
        <div class="d-flex align-items-center justify-content-around border-top pt-2 text-body-secondary">
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#announcements{{/viewurl}}" class="text-body-secondary" title="Announcements">{{#pix}} lucide/megaphone, core, Announcements {{/pix}}</a>
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#assignments{{/viewurl}}" class="text-body-secondary" title="Assignments">{{#pix}} lucide/clipboard-check, core, Assignments {{/pix}}</a>
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#discussions{{/viewurl}}" class="text-body-secondary" title="Discussions">{{#pix}} lucide/message-square, core, Discussions {{/pix}}</a>
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#files{{/viewurl}}" class="text-body-secondary" title="Files">{{#pix}} lucide/folder, core, Files {{/pix}}</a>
        </div>
    </div>
</div>
`,
};

export const TALENTLMS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — TalentLMS Corporate Left Sidebar + Widget KPI Grid
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex min-vh-100">
    {{{ output.standard_top_of_body_html }}}

    <!-- TalentLMS Left Corporate Sidebar -->
    <aside class="drawer drawer-left studio-drawer-static border-end d-none d-lg-flex flex-column p-3" style="width: 240px;" aria-label="Portal Navigation">
        <a href="{{{ config.homeurl }}}" class="d-flex align-items-center gap-2 text-decoration-none fw-bold fs-6 mb-4 px-2">
            <span class="badge text-bg-primary rounded-2 px-2 py-1">T</span>
            <span>{{{ sitename }}}</span>
        </a>
        <nav class="nav flex-column gap-1">
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2 active fw-semibold" href="{{{ config.wwwroot }}}/">
                {{#pix}} lucide/home, core {{/pix}} <span>Home</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="{{{ config.wwwroot }}}/my/courses.php">
                {{#pix}} lucide/book-open, core {{/pix}} <span>My Courses</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="{{{ config.wwwroot }}}/course/index.php">
                {{#pix}} lucide/compass, core {{/pix}} <span>Course Catalog</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="{{{ config.wwwroot }}}/calendar/view.php">
                {{#pix}} lucide/calendar, core {{/pix}} <span>Calendar</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="{{{ config.wwwroot }}}/message/index.php">
                {{#pix}} lucide/message-square, core {{/pix}} <span>Discussions</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="{{{ config.wwwroot }}}/admin/search.php">
                {{#pix}} lucide/bar-chart, core {{/pix}} <span>Administration</span>
            </a>
        </nav>

        {{#courseindex}}
            <div class="mt-4 pt-3 border-top">
                <div class="small text-uppercase fw-bold text-body-secondary px-2 mb-2">Course Units</div>
                {{{ courseindex }}}
            </div>
        {{/courseindex}}
    </aside>

    <!-- Right Main Workspace -->
    <div class="d-flex flex-column flex-grow-1 min-w-0">
        <!-- TalentLMS Slim Top Utility Bar -->
        <header class="boost-navbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between gap-3">
            <div class="input-group input-group-sm" style="max-width: 340px;">
                <span class="input-group-text bg-white border-end-0 text-secondary">{{#pix}} lucide/search, core {{/pix}}</span>
                <input type="search" class="form-control border-start-0" placeholder="Search courses, units, or users...">
            </div>
            <div class="d-flex align-items-center gap-2">
                {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
                {{{ output.edit_switch }}}
                {{#output.navbar_plugin_output}}{{{ . }}}{{/output.navbar_plugin_output}}
                {{#usermenu}}
                    <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                        {{> core/user_menu }}
                    </div>
                {{/usermenu}}
            </div>
        </header>

        <div id="page" data-region="mainpage" class="main-inner flex-grow-1 d-flex flex-column">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                <!-- TalentLMS Widget KPI Row -->
                <div class="row g-3 mb-4">
                    <div class="col-6 col-md-3">
                        <div class="card p-3 h-100">
                            <div class="small text-body-secondary d-flex align-items-center gap-1 mb-1">{{#pix}} lucide/book, core {{/pix}} In Progress</div>
                            <div class="h4 mb-0 fw-bold text-primary">4</div>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="card p-3 h-100">
                            <div class="small text-body-secondary d-flex align-items-center gap-1 mb-1">{{#pix}} lucide/check-circle, core {{/pix}} Completed</div>
                            <div class="h4 mb-0 fw-bold text-success">12</div>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="card p-3 h-100">
                            <div class="small text-body-secondary d-flex align-items-center gap-1 mb-1">{{#pix}} lucide/clock, core {{/pix}} Training Time</div>
                            <div class="h4 mb-0 fw-bold">14h 20m</div>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="card p-3 h-100">
                            <div class="small text-body-secondary d-flex align-items-center gap-1 mb-1">{{#pix}} lucide/award, core {{/pix}} Points</div>
                            <div class="h4 mb-0 fw-bold text-warning">1,450</div>
                        </div>
                    </div>
                </div>

                {{#secondarymoremenu}}
                    <div class="secondary-navigation d-print-none mb-3">
                        {{> core/secondarymoremenu}}
                    </div>
                {{/secondarymoremenu}}

                {{{ output.full_header }}}
                <div id="page-content" class="pb-3 d-print-block">
                    <div id="region-main-box">
                        <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                            {{{ output.course_content_header }}}
                            {{{ output.main_content }}}
                            {{{ output.activity_navigation }}}
                            {{{ output.course_content_footer }}}
                        </section>
                    </div>
                </div>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — TalentLMS Training Card with Resume Play Action
}}
<div class="card dashboard-card course-card h-100 overflow-hidden" data-region="course-content" data-course-id="{{{id}}}">
    <div class="p-3 text-white d-flex flex-column justify-content-between" style="min-height: 110px; background: {{#courseimage}}url('{{{courseimage}}}') center/cover no-repeat{{/courseimage}}{{^courseimage}}{{{bannerbg}}}{{/courseimage}};">
        <span class="badge bg-dark bg-opacity-50 align-self-start">{{#coursecategory}}{{{.}}}{{/coursecategory}}{{^coursecategory}}{{category}}{{/coursecategory}}</span>
        <div class="fw-bold">{{{fullname}}}</div>
    </div>
    <div class="card-body d-flex flex-column p-3">
        <p class="small text-body-secondary mb-3 flex-grow-1">{{summary}}</p>
        <div class="progress mb-2" style="height: 7px;">
            <div class="progress-bar" style="width: {{#hasprogress}}{{progress}}{{/hasprogress}}{{^hasprogress}}100{{/hasprogress}}%;"></div>
        </div>
        <div class="d-flex justify-content-between align-items-center">
            <span class="small fw-semibold text-body-secondary">{{#hasprogress}}{{progress}}% complete{{/hasprogress}}{{^hasprogress}}Ready to start{{/hasprogress}}</span>
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#course-{{id}}{{/viewurl}}" class="btn btn-sm btn-primary d-inline-flex align-items-center gap-1">
                {{#pix}} lucide/play, core {{/pix}} <span>Resume</span>
            </a>
        </div>
    </div>
</div>
`,
};

export const LEARNDASH_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — LearnDash Focus Mode (Syllabus Tree + Top Progress Bar)
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100 learndash-focus-shell">
    {{{ output.standard_top_of_body_html }}}

    <!-- LearnDash Focus Mode Top Progress Header -->
    <nav class="navbar fixed-top bg-body boost-navbar border-bottom px-3" aria-label="{{#str}} sitemenubar, admin {{/str}}">
        <div class="container-fluid gap-3">
            <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2 mb-0">
                <span class="badge text-bg-primary rounded-2 px-2 py-1">LD</span>
                <span class="d-none d-md-inline">{{{ sitename }}}</span>
            </a>

            <div class="flex-grow-1 d-none d-md-flex align-items-center gap-3" style="max-width: 440px;">
                <div class="progress flex-grow-1" style="height: 8px;">
                    <div class="progress-bar" style="width: 72%;"></div>
                </div>
                <span class="small fw-semibold text-nowrap">72% Complete</span>
            </div>

            <div class="ms-auto d-flex align-items-center gap-2">
                {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
                {{{ output.edit_switch }}}
                {{#usermenu}}
                    <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                        {{> core/user_menu }}
                    </div>
                {{/usermenu}}
            </div>
        </div>
    </nav>

    <div id="page" data-region="mainpage" class="drawers d-flex flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- LearnDash Sticky Course Syllabus Sidebar -->
        <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left studio-drawer-static border-end p-0 d-none d-lg-flex flex-column" aria-label="Course Syllabus">
            <div class="p-3 border-bottom fw-bold small text-uppercase text-body-secondary d-flex align-items-center gap-2">
                {{#pix}} lucide/layers, core {{/pix}} <span>Course Syllabus</span>
            </div>
            <div class="p-2 flex-grow-1">
                {{#courseindex}}
                    {{{ courseindex }}}
                {{/courseindex}}
                {{^courseindex}}
                    <nav class="nav flex-column gap-1">
                        <a class="nav-link d-flex align-items-center gap-2 py-2 px-2 rounded text-body-secondary text-decoration-line-through small" href="{{{ config.wwwroot }}}/my/">
                            <span class="text-success">{{#pix}} lucide/check-circle, core {{/pix}}</span>
                            <span>1. Foundations &amp; Setup</span>
                        </a>
                        <a class="nav-link active d-flex align-items-center gap-2 py-2 px-2 rounded fw-semibold small" href="{{{ config.wwwroot }}}/my/courses.php">
                            <span class="text-primary">{{#pix}} lucide/play, core {{/pix}}</span>
                            <span>2. Active Learning Module</span>
                        </a>
                        <a class="nav-link d-flex align-items-center gap-2 py-2 px-2 rounded small text-body-secondary" href="{{{ config.wwwroot }}}/course/index.php">
                            <span>{{#pix}} lucide/award, core {{/pix}}</span>
                            <span>3. Course Catalog</span>
                        </a>
                    </nav>
                {{/courseindex}}
            </div>
        </aside>

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                {{#secondarymoremenu}}
                    <div class="secondary-navigation d-print-none border-bottom mb-3">
                        {{> core/secondarymoremenu}}
                    </div>
                {{/secondarymoremenu}}
                {{{ output.full_header }}}
                <div id="page-content" class="pb-3 d-print-block">
                    <div id="region-main-box">
                        <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                            {{{ output.course_content_header }}}
                            {{{ output.main_content }}}
                            {{{ output.activity_navigation }}}
                            {{{ output.course_content_footer }}}
                        </section>
                    </div>
                </div>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};

export const SOFTR_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — Softr.io Centered Floating Pill Navigation
}}
<nav class="navbar fixed-top bg-body navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitemenubar, admin {{/str}}">
    <div class="container px-3">
        <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2">
            <span class="badge text-bg-primary rounded-3 px-2 py-1 d-inline-flex">{{#pix}} lucide/grid, core {{/pix}}</span>
            <span>{{{ sitename }}}</span>
        </a>

        {{#primarymoremenu}}
            <div class="primary-navigation mx-auto d-none d-md-flex align-items-center bg-body-tertiary border rounded-pill px-2 py-1">
                {{> core/primarymoremenu}}
            </div>
        {{/primarymoremenu}}

        <div id="usernavigation" class="navbar-nav ms-auto d-flex align-items-center gap-2">
            {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
            {{{ output.edit_switch }}}
            {{#output.navbar_plugin_output}}{{{ . }}}{{/output.navbar_plugin_output}}
            {{#usermenu}}
                <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                    {{> core/user_menu }}
                </div>
            {{/usermenu}}
        </div>
    </div>
</nav>
{{> theme_boost/primary-drawer-mobile }}
`,
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Softr.io Full-Width Bento App Shell (No Sidebars)
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100">
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <main id="page" data-region="mainpage" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <div class="container py-4" style="max-width: var(--boost-content-maxwidth, 1080px);">
            {{#secondarymoremenu}}
                <div class="secondary-navigation d-print-none mb-3">
                    {{> core/secondarymoremenu}}
                </div>
            {{/secondarymoremenu}}

            {{{ output.full_header }}}

            <div id="page-content" class="pb-3 d-print-block">
                <div id="region-main-box">
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ output.course_content_header }}}
                        {{{ output.main_content }}}
                        {{{ output.activity_navigation }}}
                        {{{ output.course_content_footer }}}
                    </section>
                </div>
            </div>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
  'theme_boost/frontpage': `{{!
    @template theme_boost/frontpage — Softr.io Centered Search + Filter-Pill Bento Hero
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <section class="frontpage-hero py-5 border-bottom text-center">
            <div class="container py-4" style="max-width: 780px;">
                <span class="badge rounded-pill text-bg-primary px-3 py-2 mb-3 d-inline-flex align-items-center gap-1">
                    {{#pix}} lucide/sparkles, core {{/pix}} <span>Modern Learning Portal</span>
                </span>
                <h1 class="display-5 fw-bold mb-3">Everything your learners need in one clean Bento workspace</h1>
                <p class="lead text-body-secondary mb-4">
                    Search courses, filter by skill track, and launch lessons without academic clutter.
                </p>
                <div class="input-group input-group-lg shadow-sm mx-auto mb-3" style="max-width: 560px;">
                    <span class="input-group-text bg-white border-end-0 text-secondary">{{#pix}} lucide/search, core {{/pix}}</span>
                    <input type="search" class="form-control border-start-0" placeholder="Search courses, tracks, or skills...">
                    <button class="btn btn-primary px-4" type="button">Search</button>
                </div>
                <div class="d-flex justify-content-center flex-wrap gap-2 small">
                    <span class="badge rounded-pill bg-white border text-dark px-3 py-2">All Tracks</span>
                    <span class="badge rounded-pill bg-white border text-dark px-3 py-2">Engineering</span>
                    <span class="badge rounded-pill bg-white border text-dark px-3 py-2">Product Design</span>
                    <span class="badge rounded-pill bg-white border text-dark px-3 py-2">Analytics</span>
                </div>
            </div>
        </section>

        <section class="py-5">
            <div class="container" style="max-width: 1080px;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2 class="h4 mb-0">Featured Bento Tracks</h2>
                    <a href="#catalog" class="btn btn-sm btn-outline-primary rounded-pill">View all →</a>
                </div>
                <div class="row g-4">
                    {{#featuredcourses}}
                        <div class="col-md-4">
                            {{> core_course/coursecard }}
                        </div>
                    {{/featuredcourses}}
                </div>
            </div>
        </section>
    </main>

    {{> theme_boost/footer }}
</div>
`,
};

export const LEARNING_LAB_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — The Learning Lab Boutique "Maison" Minimal Header
}}
<nav class="navbar fixed-top bg-body navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitemenubar, admin {{/str}}">
    <div class="container px-3 d-flex align-items-center justify-content-between">
        {{#primarymoremenu}}
            <div class="primary-navigation d-none d-md-flex small text-uppercase" style="letter-spacing: 0.1em;">
                {{> core/primarymoremenu}}
            </div>
        {{/primarymoremenu}}

        <a href="{{{ config.homeurl }}}" class="navbar-brand mx-auto fw-bold text-uppercase" style="letter-spacing: 0.22em; font-size: 1rem;">
            {{{ sitename }}}
        </a>

        <div id="usernavigation" class="navbar-nav d-flex align-items-center gap-2">
            {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
            {{{ output.edit_switch }}}
            {{#output.navbar_plugin_output}}{{{ . }}}{{/output.navbar_plugin_output}}
            {{#usermenu}}
                <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                    {{> core/user_menu }}
                </div>
            {{/usermenu}}
        </div>
    </div>
</nav>
{{> theme_boost/primary-drawer-mobile }}
`,
  'theme_boost/frontpage': `{{!
    @template theme_boost/frontpage — The Learning Lab "Maison" Lookbook & Editorial Collections
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 68px);">
        <section class="frontpage-hero py-5">
            <div class="container py-5">
                <div class="row align-items-end g-5">
                    <div class="col-lg-8">
                        <div class="small text-uppercase mb-3" style="letter-spacing: 0.2em; opacity: 0.78;">
                            MAISON ACADEMY · AUTUMN COLLECTION
                        </div>
                        <h1 class="display-4 fw-bold mb-4" style="line-height: 1.08;">
                            Brand-immersive training crafted like a luxury lookbook.
                        </h1>
                        <div class="d-flex flex-wrap gap-3">
                            <a href="#catalog" class="btn btn-primary btn-lg px-4">Explore Collections</a>
                            <a href="#login" class="btn btn-outline-secondary btn-lg px-4">Boutique Sign In</a>
                        </div>
                    </div>
                    <div class="col-lg-4">
                        <div class="border-top pt-3 small" style="border-color: rgba(255,255,255,0.22) !important;">
                            <div class="fw-semibold mb-1 text-uppercase" style="letter-spacing: 0.1em;">Curated Journeys</div>
                            <div style="opacity: 0.8;">Editorial product storytelling, retail masterclasses, and localized brand playbooks.</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="catalog" class="py-5">
            <div class="container">
                <div class="d-flex justify-content-between align-items-baseline border-bottom pb-3 mb-4">
                    <div>
                        <div class="small text-uppercase text-body-secondary" style="letter-spacing: 0.14em;">Curated Lookbooks</div>
                        <h2 class="h3 mb-0">Featured Collections</h2>
                    </div>
                    <a href="#all" class="small text-uppercase text-decoration-none fw-semibold" style="letter-spacing:0.1em;">View All →</a>
                </div>
                <div class="row g-4">
                    {{#featuredcourses}}
                        <div class="col-md-4">
                            {{> core_course/coursecard }}
                        </div>
                    {{/featuredcourses}}
                </div>
            </div>
        </section>
    </main>

    {{> theme_boost/footer }}
</div>
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — The Learning Lab Tall Editorial Lookbook Card
}}
<div class="card dashboard-card course-card h-100 overflow-hidden" data-region="course-content" data-course-id="{{{id}}}">
    <div class="p-4 text-white d-flex flex-column justify-content-between" style="min-height: 190px; background: {{#courseimage}}url('{{{courseimage}}}') center/cover no-repeat{{/courseimage}}{{^courseimage}}{{{bannerbg}}}{{/courseimage}};">
        <div class="d-flex justify-content-between align-items-center">
            <span class="small text-uppercase fw-semibold" style="letter-spacing: 0.14em; opacity: 0.9;">{{#coursecategory}}{{{.}}}{{/coursecategory}}{{^coursecategory}}{{category}}{{/coursecategory}}</span>
            {{#pix}} lucide/bookmark, core, Bookmark {{/pix}}
        </div>
        <h3 class="h5 mb-0 text-white">{{{fullname}}}</h3>
    </div>
    <div class="card-body d-flex flex-column p-4">
        <p class="small text-body-secondary mb-4 flex-grow-1">{{summary}}</p>
        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
            <span class="small fw-semibold">{{#instructor}}{{.}}{{/instructor}}{{^instructor}}{{shortname}}{{/instructor}}</span>
            <a href="{{#viewurl}}{{{viewurl}}}{{/viewurl}}{{^viewurl}}#course-{{id}}{{/viewurl}}" class="text-decoration-none fw-semibold small text-uppercase" style="letter-spacing: 0.08em;">Open →</a>
        </div>
    </div>
</div>
`,
};

export const TEACH_ON_MARS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Teach on Mars (LumApps) Mobile-First Gamified Microlearning App Shell
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100" style="padding-bottom: 68px;">
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <main id="page" data-region="mainpage" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <!-- Gamified Streak, XP & Toolbox Strip -->
        <div class="border-bottom py-3 px-3" style="background: linear-gradient(90deg, rgba(217,56,41,0.10), rgba(79,70,229,0.10));">
            <div class="container" style="max-width: 860px;">
                <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                    <div class="small text-uppercase fw-bold text-body-secondary">Today's 3-Min Learning Feed</div>
                    <div class="d-flex align-items-center gap-2">
                        <span class="badge rounded-pill text-bg-danger d-inline-flex align-items-center gap-1 px-3 py-2">
                            {{#pix}} lucide/flame, core {{/pix}} <span>7-Day Streak</span>
                        </span>
                        <span class="badge rounded-pill text-bg-dark d-inline-flex align-items-center gap-1 px-3 py-2">
                            {{#pix}} lucide/award, core {{/pix}} <span>Level 8 · 2,450 XP</span>
                        </span>
                    </div>
                </div>
                <div class="d-flex flex-wrap gap-2">
                    <span class="badge rounded-pill text-bg-primary d-inline-flex align-items-center gap-1 px-3 py-2">{{#pix}} lucide/play, core {{/pix}} <span>Shake'n'Learn · 3m</span></span>
                    <span class="badge rounded-pill text-bg-success d-inline-flex align-items-center gap-1 px-3 py-2">{{#pix}} lucide/check-circle, core {{/pix}} <span>Daily Quiz</span></span>
                    <span class="badge rounded-pill text-bg-info d-inline-flex align-items-center gap-1 px-3 py-2">{{#pix}} lucide/wrench, core {{/pix}} <span>Toolbox Guides</span></span>
                </div>
            </div>
        </div>

        <!-- Centered Mobile-First App Feed Column -->
        <div class="container py-4" style="max-width: 860px;">
            {{#secondarymoremenu}}
                <div class="secondary-navigation d-print-none mb-3">
                    {{> core/secondarymoremenu}}
                </div>
            {{/secondarymoremenu}}

            {{{ output.full_header }}}
            <div id="page-content" class="pb-3 d-print-block">
                <div id="region-main-box">
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ output.course_content_header }}}
                        {{{ output.main_content }}}
                        {{{ output.activity_navigation }}}
                        {{{ output.course_content_footer }}}
                    </section>
                </div>
            </div>
        </div>
    </main>

    {{> theme_boost/footer }}

    <!-- Teach on Mars Thumb-Friendly Persistent Bottom Navigation Bar -->
    <nav class="fixed-bottom border-top shadow-sm py-2 px-3 bg-body" aria-label="App Navigation">
        <div class="container d-flex justify-content-around align-items-center" style="max-width: 640px;">
            <a href="{{{ config.wwwroot }}}/my/" class="d-flex flex-column align-items-center text-decoration-none text-primary small fw-semibold">
                {{#pix}} lucide/home, core {{/pix}}
                <span style="font-size: 0.7rem;">Feed</span>
            </a>
            <a href="{{{ config.wwwroot }}}/course/index.php" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/compass, core {{/pix}}
                <span style="font-size: 0.7rem;">Catalog</span>
            </a>
            <a href="{{{ config.wwwroot }}}/my/courses.php" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/wrench, core {{/pix}}
                <span style="font-size: 0.7rem;">Courses</span>
            </a>
            <a href="{{{ config.wwwroot }}}/user/profile.php" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/user, core {{/pix}}
                <span style="font-size: 0.7rem;">Profile</span>
            </a>
        </div>
    </nav>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};

export const CLEAN_UNIVERSITY_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Clean University Academic Portal with Term Utility Bar
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100">
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <div id="page" data-region="mainpage" class="flex-grow-1 d-flex flex-column" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- University Academic Term & Quick Resources Strip -->
        <div class="border-bottom py-2 px-4 small" style="background-color: var(--boost-header-banner-bg);">
            <div class="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-3">
                    <span class="fw-semibold d-inline-flex align-items-center gap-1">{{#pix}} lucide/calendar, core {{/pix}} <span>Fall Term 2026</span></span>
                    <span class="text-body-secondary d-none d-sm-inline">·</span>
                    <a href="{{{ config.wwwroot }}}/course/index.php" class="text-decoration-none d-none d-sm-inline-flex align-items-center gap-1">{{#pix}} lucide/book-open, core {{/pix}} <span>Catalog</span></a>
                </div>
                <span class="badge rounded-pill text-bg-primary">Week 4 of 15</span>
            </div>
        </div>

        <div class="drawers d-flex flex-grow-1">
            {{#courseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left studio-drawer-static border-end p-3 d-none d-lg-block" aria-label="Course Outline">
                    {{{ courseindex }}}
                </aside>
            {{/courseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                    {{#secondarymoremenu}}
                        <div class="secondary-navigation d-print-none border-bottom mb-3">
                            {{> core/secondarymoremenu}}
                        </div>
                    {{/secondarymoremenu}}

                    {{{ output.full_header }}}
                    <div id="page-content" class="pb-3 d-print-block">
                        <div id="region-main-box">
                            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                                {{{ output.course_content_header }}}
                                {{{ output.main_content }}}
                                {{{ output.activity_navigation }}}
                                {{{ output.course_content_footer }}}
                            </section>
                        </div>
                    </div>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>

            {{#hasblocks}}
                <aside id="theme_boost-drawers-blocks" class="drawer drawer-right studio-drawer-static border-start p-3 d-none d-xl-block" aria-label="Academic Deadlines">
                    <div class="small text-uppercase fw-bold text-body-secondary mb-3 d-flex align-items-center gap-1">
                        {{#pix}} lucide/clock, core {{/pix}} <span>Blocks &amp; Deadlines</span>
                    </div>
                    {{{ addblockbutton }}}
                    {{{ sidepreblocks }}}
                </aside>
            {{/hasblocks}}
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};

export const MODERN_SAAS_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — Modern SaaS Product-Academy Navbar with Command Search Pill
}}
<nav class="navbar fixed-top bg-body navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitemenubar, admin {{/str}}">
    <div class="container-fluid px-4 gap-3">
        <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2">
            <span class="badge text-bg-primary rounded-2 px-2 py-1 d-inline-flex">{{#pix}} lucide/sparkles, core {{/pix}}</span>
            <span>{{{ sitename }}}</span>
        </a>

        {{#primarymoremenu}}
            <div class="primary-navigation d-none d-lg-block">
                {{> core/primarymoremenu}}
            </div>
        {{/primarymoremenu}}

        <div id="usernavigation" class="navbar-nav ms-auto d-flex align-items-center gap-2">
            {{#output.colour_mode_menu}}{{{ . }}}{{/output.colour_mode_menu}}
            {{{ output.edit_switch }}}
            {{#output.navbar_plugin_output}}{{{ . }}}{{/output.navbar_plugin_output}}
            {{#usermenu}}
                <div class="d-flex align-items-stretch usermenu-container" data-region="usermenu">
                    {{> core/user_menu }}
                </div>
            {{/usermenu}}
        </div>
    </div>
</nav>
{{> theme_boost/primary-drawer-mobile }}
`,
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Modern SaaS Docs-Style Left Rail (No Right Blocks Drawer)
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100">
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <div id="page" data-region="mainpage" class="drawers d-flex flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        {{#courseindex}}
            <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left studio-drawer-static border-end p-3 d-none d-lg-block" style="width: 260px;" aria-label="Academy Navigation">
                {{{ courseindex }}}
            </aside>
        {{/courseindex}}

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                {{#secondarymoremenu}}
                    <div class="secondary-navigation d-print-none mb-3">
                        {{> core/secondarymoremenu}}
                    </div>
                {{/secondarymoremenu}}

                {{{ output.full_header }}}
                <div id="page-content" class="pb-3 d-print-block">
                    <div id="region-main-box">
                        <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                            {{{ output.course_content_header }}}
                            {{{ output.main_content }}}
                            {{{ output.activity_navigation }}}
                            {{{ output.course_content_footer }}}
                        </section>
                    </div>
                </div>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};

export const CORPORATE_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Corporate Enterprise L&D Portal with Compliance Status Bar
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100">
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <div id="page" data-region="mainpage" class="flex-grow-1 d-flex flex-column" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- Executive L&D Compliance Status Strip -->
        <div class="border-bottom bg-body py-2 px-4 small">
            <div class="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div class="d-flex flex-wrap align-items-center gap-4">
                    <span class="d-inline-flex align-items-center gap-1 fw-semibold text-success">
                        {{#pix}} lucide/check-circle, core {{/pix}} <span>Compliance: 94% On Track</span>
                    </span>
                    <span class="d-inline-flex align-items-center gap-1 text-warning fw-semibold">
                        {{#pix}} lucide/clock, core {{/pix}} <span>2 Mandatory Modules Due</span>
                    </span>
                    <span class="d-inline-flex align-items-center gap-1 text-body-secondary">
                        {{#pix}} lucide/award, core {{/pix}} <span>3 Active Certifications</span>
                    </span>
                </div>
                <span class="badge text-bg-primary">Q4 Learning Cycle</span>
            </div>
        </div>

        <div class="drawers d-flex flex-grow-1">
            {{#courseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left studio-drawer-static border-end p-3 d-none d-lg-block" aria-label="Training Modules">
                    {{{ courseindex }}}
                </aside>
            {{/courseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                    {{#secondarymoremenu}}
                        <div class="secondary-navigation d-print-none border-bottom mb-3">
                            {{> core/secondarymoremenu}}
                        </div>
                    {{/secondarymoremenu}}

                    {{{ output.full_header }}}
                    <div id="page-content" class="pb-3 d-print-block">
                        <div id="region-main-box">
                            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                                {{{ output.course_content_header }}}
                                {{{ output.main_content }}}
                                {{{ output.activity_navigation }}}
                                {{{ output.course_content_footer }}}
                            </section>
                        </div>
                    </div>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>
        </div>
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};

export const HIGH_CONTRAST_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — High-Contrast WCAG AAA Low-Distraction Accessible Shell
}}
{{> theme_boost/head }}

<body {{{ bodyattributes }}}>
{{> core/local/toast/wrapper}}
<div id="page-wrapper" class="d-print-block d-flex flex-column min-vh-100">
    <a href="#region-main" class="visually-hidden-focusable p-2 bg-primary text-white fw-bold">Skip to main content</a>
    {{{ output.standard_top_of_body_html }}}
    {{> theme_boost/navbar }}

    <main id="page" data-region="mainpage" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- Persistent WCAG AAA Accessibility Control Strip -->
        <div class="border-bottom py-2 px-4 bg-body-tertiary">
            <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2" style="max-width: 900px;">
                <span class="small fw-bold d-inline-flex align-items-center gap-1">
                    {{#pix}} lucide/help-circle, core {{/pix}} <span>Accessible Reading Mode (WCAG AAA)</span>
                </span>
                <div class="btn-group btn-group-sm" role="group" aria-label="Text size and contrast">
                    <button type="button" class="btn btn-outline-secondary fw-bold" onclick="document.documentElement.style.fontSize='95%'">Text A-</button>
                    <button type="button" class="btn btn-outline-secondary fw-bold" onclick="document.documentElement.style.fontSize='105%'">Text A</button>
                    <button type="button" class="btn btn-outline-secondary fw-bold" onclick="document.documentElement.style.fontSize='120%'">Text A+</button>
                    <button type="button" class="btn btn-primary fw-bold" onclick="document.body.classList.toggle('boost-high-contrast')">Boost Contrast</button>
                </div>
            </div>
        </div>

        <!-- Single-Column Low-Distraction Reading Canvas -->
        <div class="container py-4" style="max-width: 900px;">
            {{#secondarymoremenu}}
                <div class="secondary-navigation d-print-none border-bottom mb-3">
                    {{> core/secondarymoremenu}}
                </div>
            {{/secondarymoremenu}}

            {{{ output.full_header }}}
            <div id="page-content" class="pb-3 d-print-block">
                <div id="region-main-box">
                    <section id="region-main" tabindex="-1" aria-label="{{#str}} content, core {{/str}}">
                        {{{ output.course_content_header }}}
                        {{{ output.main_content }}}
                        {{{ output.activity_navigation }}}
                        {{{ output.course_content_footer }}}
                    </section>
                </div>
            </div>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
    {{{ output.standard_after_main_region_html }}}
</div>
</body>
</html>
${MOODLE_DRAWER_JS}
`,
};
