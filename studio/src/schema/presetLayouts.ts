/**
 * Deep structural Mustache template overrides for all 6 LMS/app-inspired presets.
 * Uses the Studio's Lucide-style SVG icon pack via {{#pix}} lucide/<name>, core {{/pix}}
 * so there are zero emoji or placeholder glyphs, and exports cleanly into <slug>/templates/.
 */

export const CANVAS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Canvas LMS Global Left Icon Rail + Course Nav + To-Do Stream
}}
<div id="page-wrapper" class="d-flex min-vh-100 canvas-shell">
    <!-- Canvas Global Navigation Vertical Icon Rail -->
    <aside class="canvas-global-rail d-flex flex-column align-items-center py-3 gap-1" aria-label="Global navigation">
        <a href="{{{ config.homeurl }}}" class="canvas-rail-logo mb-2 text-decoration-none fw-bold text-white" title="{{sitename}}">
            M
        </a>
        <a href="#account" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/user, core, Account {{/pix}}</span>
            <span class="canvas-rail-label">Account</span>
        </a>
        <a href="#dashboard" class="canvas-rail-item text-decoration-none active">
            <span class="canvas-rail-icon">{{#pix}} lucide/dashboard, core, Dashboard {{/pix}}</span>
            <span class="canvas-rail-label">Dashboard</span>
        </a>
        <a href="#courses" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/book, core, Courses {{/pix}}</span>
            <span class="canvas-rail-label">Courses</span>
        </a>
        <a href="#calendar" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/calendar, core, Calendar {{/pix}}</span>
            <span class="canvas-rail-label">Calendar</span>
        </a>
        <a href="#inbox" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/inbox, core, Inbox {{/pix}}</span>
            <span class="canvas-rail-label">Inbox</span>
        </a>
        <a href="#history" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{#pix}} lucide/clock, core, History {{/pix}}</span>
            <span class="canvas-rail-label">History</span>
        </a>
        <a href="#help" class="canvas-rail-item text-decoration-none mt-auto">
            <span class="canvas-rail-icon">{{#pix}} lucide/help-circle, core, Help {{/pix}}</span>
            <span class="canvas-rail-label">Help</span>
        </a>
    </aside>

    <!-- Main Canvas Column -->
    <div class="d-flex flex-column flex-grow-1 min-w-0">
        <!-- Slim Canvas Breadcrumb Bar -->
        <header class="canvas-topbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center gap-2 small">
                <span class="text-danger d-inline-flex">{{#pix}} lucide/menu, core, Toggle Course Menu {{/pix}}</span>
                <span class="fw-semibold">{{pagetitle}}</span>
            </div>
            {{#showeditswitch}}
                <div class="form-check form-switch form-check-reverse mb-0 text-nowrap">
                    <input class="form-check-input" type="checkbox" role="switch" id="boost-edit-switch">
                    <label class="form-check-label small" for="boost-edit-switch">{{#str}} editmode, core {{/str}}</label>
                </div>
            {{/showeditswitch}}
        </header>

        <div id="page" class="drawers d-flex flex-grow-1">
            {{#hascourseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block" aria-label="Course Navigation">
                    <div class="small text-body-secondary fst-italic mb-2">2026 Fall Term</div>
                    <nav class="nav flex-column gap-1">
                        {{#secondarynavitems}}
                            <a class="nav-link py-1 px-2 {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                        {{/secondarynavitems}}
                        <hr class="my-2">
                        <div class="small text-uppercase fw-semibold text-body-secondary px-2 mb-1">Modules</div>
                        {{#courseindexitems}}
                            <a class="nav-link py-1 px-2 small {{#active}}active{{/active}}" href="#section-{{id}}">{{title}}</a>
                        {{/courseindexitems}}
                    </nav>
                </aside>
            {{/hascourseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-3">
                    {{> core/full_header }}
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ maincontent }}}
                    </section>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>

            {{#hasblocks}}
                <aside id="theme_boost-drawers-blocks" class="drawer drawer-right border-start p-3 d-none d-xl-block" aria-label="To Do">
                    <div class="fw-bold small border-bottom pb-2 mb-3 d-flex align-items-center gap-2">
                        {{#pix}} lucide/clipboard-check, core {{/pix}}
                        <span>To Do</span>
                    </div>
                    {{#blocks}}
                        <div class="pb-3 mb-3 border-bottom d-flex gap-2">
                            <span class="text-body-secondary pt-1">{{#pix}} lucide/calendar, core {{/pix}}</span>
                            <div>
                                <div class="fw-semibold small">{{title}}</div>
                                <div class="small text-body-secondary">{{body}}</div>
                            </div>
                        </div>
                    {{/blocks}}
                </aside>
            {{/hasblocks}}
        </div>
    </div>
</div>
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — Authentic Canvas Course Card with 4 Bottom Action Icons
}}
<div class="card dashboard-card h-100 overflow-hidden">
    <div class="p-3 text-white d-flex justify-content-end align-items-start" style="min-height: 120px; background: {{{bannerbg}}};">
        <span class="badge bg-dark bg-opacity-50">{{category}}</span>
    </div>
    <div class="card-body d-flex flex-column p-3">
        <a href="#course-{{id}}" class="fw-bold text-decoration-none mb-1">{{fullname}}</a>
        <div class="small text-body-secondary mb-3 flex-grow-1">{{instructor}} · 2026 Fall</div>
        <div class="d-flex align-items-center justify-content-around border-top pt-2 text-body-secondary">
            <a href="#announcements" class="text-body-secondary" title="Announcements">{{#pix}} lucide/megaphone, core, Announcements {{/pix}}</a>
            <a href="#assignments" class="text-body-secondary" title="Assignments">{{#pix}} lucide/clipboard-check, core, Assignments {{/pix}}</a>
            <a href="#discussions" class="text-body-secondary" title="Discussions">{{#pix}} lucide/message-square, core, Discussions {{/pix}}</a>
            <a href="#files" class="text-body-secondary" title="Files">{{#pix}} lucide/folder, core, Files {{/pix}}</a>
        </div>
    </div>
</div>
`,
};

export const TALENTLMS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — TalentLMS Corporate Left Sidebar + Widget KPI Grid
}}
<div id="page-wrapper" class="d-flex min-vh-100">
    <!-- TalentLMS Left Corporate Sidebar -->
    <aside class="drawer drawer-left border-end d-none d-lg-flex flex-column p-3" style="width: 240px;" aria-label="Portal Navigation">
        <a href="{{{ config.homeurl }}}" class="d-flex align-items-center gap-2 text-decoration-none fw-bold fs-6 mb-4 px-2">
            <span class="badge text-bg-primary rounded-2 px-2 py-1">T</span>
            <span>{{{ sitename }}}</span>
        </a>
        <nav class="nav flex-column gap-1">
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2 active fw-semibold" href="#home">
                {{#pix}} lucide/home, core {{/pix}} <span>Home</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="#courses">
                {{#pix}} lucide/book-open, core {{/pix}} <span>My Courses</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="#catalog">
                {{#pix}} lucide/compass, core {{/pix}} <span>Course Catalog</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="#calendar">
                {{#pix}} lucide/calendar, core {{/pix}} <span>Calendar</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="#messages">
                {{#pix}} lucide/message-square, core {{/pix}} <span>Discussions</span>
            </a>
            <a class="nav-link d-flex align-items-center gap-2 rounded px-2 py-2" href="#reports">
                {{#pix}} lucide/bar-chart, core {{/pix}} <span>Progress &amp; Reports</span>
            </a>
        </nav>

        {{#hascourseindex}}
            <div class="mt-4 pt-3 border-top">
                <div class="small text-uppercase fw-bold text-body-secondary px-2 mb-2">Course Units</div>
                <nav class="nav flex-column gap-1">
                    {{#courseindexitems}}
                        <a class="nav-link py-1 px-2 small rounded {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">{{title}}</a>
                    {{/courseindexitems}}
                </nav>
            </div>
        {{/hascourseindex}}
    </aside>

    <!-- Right Main Workspace -->
    <div class="d-flex flex-column flex-grow-1 min-w-0">
        <!-- TalentLMS Slim Top Utility Bar -->
        <header class="boost-navbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between gap-3">
            <div class="input-group input-group-sm" style="max-width: 340px;">
                <span class="input-group-text bg-white border-end-0 text-secondary">{{#pix}} lucide/search, core {{/pix}}</span>
                <input type="search" class="form-control border-start-0" placeholder="Search courses, units, or users...">
            </div>
            <div class="d-flex align-items-center gap-3">
                <span class="d-inline-flex">{{#pix}} lucide/bell, core, Notifications {{/pix}}</span>
                <div class="d-flex align-items-center gap-2">
                    <span class="avatar rounded-circle bg-white text-primary d-inline-flex align-items-center justify-content-center fw-bold" style="width:30px;height:30px;font-size:0.78rem;">
                        {{userinitials}}
                    </span>
                    <span class="small d-none d-md-inline fw-semibold">{{userfullname}}</span>
                </div>
            </div>
        </header>

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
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

                {{> core/full_header }}
                <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                    {{{ maincontent }}}
                </section>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
</div>
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — TalentLMS Training Card with Resume Play Action
}}
<div class="card dashboard-card h-100 overflow-hidden">
    <div class="p-3 text-white d-flex flex-column justify-content-between" style="min-height: 110px; background: {{{bannerbg}}};">
        <span class="badge bg-dark bg-opacity-50 align-self-start">{{category}}</span>
        <div class="fw-bold">{{fullname}}</div>
    </div>
    <div class="card-body d-flex flex-column p-3">
        <p class="small text-body-secondary mb-3 flex-grow-1">{{summary}}</p>
        <div class="progress mb-2" style="height: 7px;">
            <div class="progress-bar" style="width: {{#hasprogress}}{{progress}}{{/hasprogress}}{{^hasprogress}}100{{/hasprogress}}%;"></div>
        </div>
        <div class="d-flex justify-content-between align-items-center">
            <span class="small fw-semibold text-body-secondary">{{#hasprogress}}{{progress}}% complete{{/hasprogress}}{{^hasprogress}}Ready to start{{/hasprogress}}</span>
            <a href="#course-{{id}}" class="btn btn-sm btn-primary d-inline-flex align-items-center gap-1">
                {{#pix}} lucide/play, core {{/pix}} <span>Resume</span>
            </a>
        </div>
    </div>
</div>
`,
};

export const LEARNDASH_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — LearnDash Focus Mode (Nested Lesson/Topic/Quiz Tree + Top Progress Bar)
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100 learndash-focus-shell">
    <!-- LearnDash Focus Mode Top Progress Header -->
    <nav class="navbar fixed-top boost-navbar border-bottom px-3" aria-label="{{#str}} sitenavigation, core {{/str}}">
        <div class="container-fluid gap-3">
            <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2 mb-0">
                <span class="badge text-bg-primary rounded-2 px-2 py-1">LD</span>
                <span class="d-none d-md-inline">{{{ sitename }}}</span>
            </a>

            <div class="flex-grow-1 d-none d-md-flex align-items-center gap-3" style="max-width: 480px;">
                <div class="progress flex-grow-1" style="height: 8px;">
                    <div class="progress-bar" style="width: 72%;"></div>
                </div>
                <span class="small fw-semibold text-nowrap">72% Complete · 5/7 Steps</span>
            </div>

            <div class="ms-auto d-flex align-items-center gap-2">
                <button type="button" class="btn btn-sm btn-success rounded-pill px-3 d-inline-flex align-items-center gap-1">
                    {{#pix}} lucide/check-circle, core {{/pix}} <span>Mark Complete</span>
                </button>
                <span class="avatar rounded-circle text-bg-primary d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.8rem;">
                    {{userinitials}}
                </span>
            </div>
        </div>
    </nav>

    <div id="page" class="drawers d-flex flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- LearnDash Sticky Hierarchical Lesson -> Topic -> Quiz Tree -->
        <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-0 d-none d-lg-flex flex-column" aria-label="Course Syllabus">
            <div class="p-3 border-bottom fw-bold small text-uppercase text-body-secondary d-flex align-items-center gap-2">
                {{#pix}} lucide/layers, core {{/pix}} <span>Course Syllabus</span>
            </div>
            <nav class="nav flex-column p-2 gap-1">
                <a class="nav-link d-flex align-items-center gap-2 py-2 px-2 rounded text-body-secondary text-decoration-line-through small" href="#lesson-1">
                    <span class="text-success">{{#pix}} lucide/check-circle, core {{/pix}}</span>
                    <span>1. Foundations &amp; Setup</span>
                </a>
                <a class="nav-link active d-flex align-items-center gap-2 py-2 px-2 rounded fw-semibold small" href="#lesson-2">
                    <span class="text-primary">{{#pix}} lucide/play, core {{/pix}}</span>
                    <span>2. Mustache &amp; BS5 Architecture</span>
                </a>
                <div class="ps-4 d-flex flex-column gap-1 mb-1">
                    <a class="nav-link py-1 px-2 small text-body-secondary d-flex align-items-center gap-2 text-decoration-line-through" href="#topic-2a">
                        <span class="text-success">{{#pix}} lucide/check-circle, core {{/pix}}</span> <span>Topic: Template Overrides</span>
                    </a>
                    <a class="nav-link py-1 px-2 small fw-semibold d-flex align-items-center gap-2" href="#topic-2b">
                        <span class="text-primary">{{#pix}} lucide/file-text, core {{/pix}}</span> <span>Topic: Pre/Post SCSS</span>
                    </a>
                    <a class="nav-link py-1 px-2 small text-body-secondary d-flex align-items-center gap-2" href="#quiz-2">
                        <span>{{#pix}} lucide/clipboard-check, core {{/pix}}</span> <span>Lesson Quiz (10 Qs)</span>
                    </a>
                </div>
                <a class="nav-link d-flex align-items-center gap-2 py-2 px-2 rounded small text-body-secondary" href="#lesson-3">
                    <span>{{#pix}} lucide/lock, core {{/pix}}</span>
                    <span>3. Assessments &amp; Grading</span>
                </a>
                <a class="nav-link d-flex align-items-center gap-2 py-2 px-2 rounded small text-body-secondary" href="#lesson-4">
                    <span>{{#pix}} lucide/award, core {{/pix}}</span>
                    <span>4. Final Certificate Project</span>
                </a>
            </nav>
        </aside>

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                {{> core/full_header }}
                <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                    {{{ maincontent }}}
                </section>
                <div class="d-flex justify-content-between align-items-center border-top pt-4 mt-4">
                    <a href="#prev-lesson" class="btn btn-outline-secondary">← Previous Lesson</a>
                    <a href="#next-lesson" class="btn btn-primary">Next Lesson →</a>
                </div>
            </div>
        </div>
    </div>
</div>
`,
};

export const SOFTR_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — Softr.io Centered Floating Pill Navigation
}}
<nav class="navbar fixed-top navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitenavigation, core {{/str}}">
    <div class="container px-3">
        <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2">
            <span class="badge text-bg-primary rounded-3 px-2 py-1 d-inline-flex">{{#pix}} lucide/grid, core {{/pix}}</span>
            <span>{{{ sitename }}}</span>
        </a>

        <div class="mx-auto d-none d-md-flex align-items-center gap-1 bg-body-tertiary border rounded-pill p-1">
            {{#primarynavitems}}
                <a class="nav-link rounded-pill px-3 py-1 small text-nowrap {{#isactive}}bg-white shadow-sm fw-semibold text-primary{{/isactive}}" href="{{{url}}}">
                    {{{text}}}
                </a>
            {{/primarynavitems}}
        </div>

        <div class="d-flex align-items-center gap-2">
            <a href="#catalog" class="btn btn-sm btn-primary rounded-pill px-3 d-none d-sm-inline-flex align-items-center gap-1">
                {{#pix}} lucide/sparkles, core {{/pix}} <span>Explore</span>
            </a>
            <span class="avatar rounded-circle text-bg-dark d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.78rem;">
                {{userinitials}}
            </span>
        </div>
    </div>
</nav>
`,
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Softr.io Full-Width Bento App Shell (No Sidebars)
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <div class="container py-4" style="max-width: var(--boost-content-maxwidth, 1080px);">
            {{#hassecondarynav}}
                <div class="secondary-navigation mb-3">
                    <ul class="nav nav-tabs border-0">
                        {{#secondarynavitems}}
                            <li class="nav-item">
                                <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                            </li>
                        {{/secondarynavitems}}
                    </ul>
                </div>
            {{/hassecondarynav}}

            {{> core/full_header }}

            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                {{{ maincontent }}}
            </section>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
</div>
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
<nav class="navbar fixed-top navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitenavigation, core {{/str}}">
    <div class="container px-3 d-flex align-items-center justify-content-between">
        <div class="d-none d-md-flex align-items-center gap-3 small text-uppercase" style="letter-spacing: 0.1em;">
            {{#primarynavitems}}
                <a class="nav-link px-0 text-nowrap {{#isactive}}active fw-semibold{{/isactive}}" href="{{{url}}}">{{{text}}}</a>
            {{/primarynavitems}}
        </div>

        <a href="{{{ config.homeurl }}}" class="navbar-brand mx-auto fw-bold text-uppercase" style="letter-spacing: 0.22em; font-size: 1rem;">
            {{{ sitename }}}
        </a>

        <div class="d-flex align-items-center gap-3">
            <span class="d-inline-flex">{{#pix}} lucide/search, core, Search {{/pix}}</span>
            <span class="d-inline-flex">{{#pix}} lucide/bookmark, core, Saved {{/pix}}</span>
            <span class="avatar rounded-circle text-bg-primary d-inline-flex align-items-center justify-content-center fw-semibold" style="width:30px;height:30px;font-size:0.75rem;">
                {{userinitials}}
            </span>
        </div>
    </div>
</nav>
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
<div class="card dashboard-card h-100 overflow-hidden">
    <div class="p-4 text-white d-flex flex-column justify-content-between" style="min-height: 190px; background: {{{bannerbg}}};">
        <div class="d-flex justify-content-between align-items-center">
            <span class="small text-uppercase fw-semibold" style="letter-spacing: 0.14em; opacity: 0.9;">{{category}}</span>
            {{#pix}} lucide/bookmark, core, Bookmark {{/pix}}
        </div>
        <h3 class="h5 mb-0 text-white">{{fullname}}</h3>
    </div>
    <div class="card-body d-flex flex-column p-4">
        <p class="small text-body-secondary mb-4 flex-grow-1">{{summary}}</p>
        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
            <span class="small fw-semibold">{{instructor}}</span>
            <a href="#course-{{id}}" class="text-decoration-none fw-semibold small text-uppercase" style="letter-spacing: 0.08em;">Open →</a>
        </div>
    </div>
</div>
`,
};

export const TEACH_ON_MARS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Teach on Mars (LumApps) Mobile-First Gamified Microlearning App Shell
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100" style="padding-bottom: 68px;">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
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
            {{> core/full_header }}
            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                {{{ maincontent }}}
            </section>
        </div>
    </main>

    <!-- Teach on Mars Thumb-Friendly Persistent Bottom Navigation Bar -->
    <nav class="fixed-bottom border-top shadow-sm py-2 px-3 bg-body" aria-label="App Navigation">
        <div class="container d-flex justify-content-around align-items-center" style="max-width: 640px;">
            <a href="#feed" class="d-flex flex-column align-items-center text-decoration-none text-primary small fw-semibold">
                {{#pix}} lucide/home, core {{/pix}}
                <span style="font-size: 0.7rem;">Feed</span>
            </a>
            <a href="#catalog" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/compass, core {{/pix}}
                <span style="font-size: 0.7rem;">Catalog</span>
            </a>
            <a href="#toolbox" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/wrench, core {{/pix}}
                <span style="font-size: 0.7rem;">Toolbox</span>
            </a>
            <a href="#profile" class="d-flex flex-column align-items-center text-decoration-none text-body-secondary small">
                {{#pix}} lucide/user, core {{/pix}}
                <span style="font-size: 0.7rem;">Profile</span>
            </a>
        </div>
    </nav>
</div>
`,
};

export const CLEAN_UNIVERSITY_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Clean University Academic Portal with Term Utility Bar
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <div id="page" class="flex-grow-1 d-flex flex-column" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- University Academic Term & Quick Resources Strip -->
        <div class="border-bottom py-2 px-4 small" style="background-color: var(--boost-header-banner-bg);">
            <div class="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-3">
                    <span class="fw-semibold d-inline-flex align-items-center gap-1">{{#pix}} lucide/calendar, core {{/pix}} <span>Fall Term 2026</span></span>
                    <span class="text-body-secondary d-none d-sm-inline">·</span>
                    <a href="#library" class="text-decoration-none d-none d-sm-inline-flex align-items-center gap-1">{{#pix}} lucide/book-open, core {{/pix}} <span>Library</span></a>
                    <a href="#advising" class="text-decoration-none d-none d-md-inline-flex align-items-center gap-1">{{#pix}} lucide/help-circle, core {{/pix}} <span>Academic Advising</span></a>
                </div>
                <span class="badge rounded-pill text-bg-primary">Week 4 of 15</span>
            </div>
        </div>

        <div class="drawers d-flex flex-grow-1">
            {{#hascourseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block" aria-label="Course Outline">
                    <div class="small text-uppercase fw-bold text-body-secondary mb-2 d-flex align-items-center gap-1">
                        {{#pix}} lucide/layers, core {{/pix}} <span>Syllabus Outline</span>
                    </div>
                    <nav class="nav flex-column gap-1">
                        {{#courseindexitems}}
                            <a class="nav-link py-2 px-2 rounded small {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">{{title}}</a>
                        {{/courseindexitems}}
                    </nav>
                </aside>
            {{/hascourseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                    {{#hassecondarynav}}
                        <div class="secondary-navigation border-bottom mb-3">
                            <ul class="nav nav-tabs border-0">
                                {{#secondarynavitems}}
                                    <li class="nav-item">
                                        <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                                    </li>
                                {{/secondarynavitems}}
                            </ul>
                        </div>
                    {{/hassecondarynav}}

                    {{> core/full_header }}
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ maincontent }}}
                    </section>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>

            {{#hasblocks}}
                <aside id="theme_boost-drawers-blocks" class="drawer drawer-right border-start p-3 d-none d-xl-block" aria-label="Academic Deadlines">
                    <div class="small text-uppercase fw-bold text-body-secondary mb-3 d-flex align-items-center gap-1">
                        {{#pix}} lucide/clock, core {{/pix}} <span>Upcoming Deadlines</span>
                    </div>
                    {{#blocks}}
                        <div class="card mb-3">
                            <div class="card-body p-3">
                                <h2 class="h6 card-title mb-1">{{title}}</h2>
                                <p class="card-text small text-body-secondary mb-0">{{body}}</p>
                            </div>
                        </div>
                    {{/blocks}}
                </aside>
            {{/hasblocks}}
        </div>
    </div>
</div>
`,
};

export const MODERN_SAAS_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — Modern SaaS Product-Academy Navbar with Command Search Pill
}}
<nav class="navbar fixed-top navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitenavigation, core {{/str}}">
    <div class="container-fluid px-4 gap-3">
        <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2">
            <span class="badge text-bg-primary rounded-2 px-2 py-1 d-inline-flex">{{#pix}} lucide/sparkles, core {{/pix}}</span>
            <span>{{{ sitename }}}</span>
        </a>

        <div class="primary-navigation d-none d-lg-block">
            <ul class="nav navbar-nav gap-1">
                {{#primarynavitems}}
                    <li class="nav-item">
                        <a class="nav-link text-nowrap rounded-2 px-2 {{#isactive}}active fw-semibold{{/isactive}}" href="{{{url}}}">{{{text}}}</a>
                    </li>
                {{/primarynavitems}}
            </ul>
        </div>

        <div class="ms-auto d-flex align-items-center gap-2">
            <div class="d-none d-md-flex align-items-center gap-2 border rounded-pill px-3 py-1 small text-body-secondary bg-body-tertiary" style="min-width: 200px;">
                {{#pix}} lucide/search, core {{/pix}}
                <span class="flex-grow-1">Search docs &amp; courses…</span>
                <kbd class="small bg-body border text-body-secondary px-1 rounded">⌘K</kbd>
            </div>
            <span class="avatar rounded-circle text-bg-primary d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.8rem;">
                {{userinitials}}
            </span>
        </div>
    </div>
</nav>
`,
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Modern SaaS Docs-Style Left Rail (No Right Blocks Drawer)
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <div id="page" class="drawers d-flex flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block" style="width: 260px;" aria-label="Academy Navigation">
            <div class="small text-uppercase fw-semibold text-body-secondary px-2 mb-2">Getting Started</div>
            <nav class="nav flex-column gap-1 mb-3">
                {{#courseindexitems}}
                    <a class="nav-link py-2 px-2 rounded small d-flex align-items-center gap-2 {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">
                        {{#pix}} lucide/book-open, core {{/pix}} <span>{{title}}</span>
                    </a>
                {{/courseindexitems}}
            </nav>
            <div class="card p-3 mt-3">
                <div class="small fw-semibold mb-1 d-flex align-items-center gap-1">{{#pix}} lucide/award, core {{/pix}} <span>Certification Track</span></div>
                <div class="small text-body-secondary mb-2">Complete all 4 modules to earn your verified badge.</div>
                <div class="progress" style="height: 6px;"><div class="progress-bar" style="width: 72%;"></div></div>
            </div>
        </aside>

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                {{#hassecondarynav}}
                    <div class="secondary-navigation mb-3">
                        <ul class="nav nav-tabs border-0">
                            {{#secondarynavitems}}
                                <li class="nav-item">
                                    <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                                </li>
                            {{/secondarynavitems}}
                        </ul>
                    </div>
                {{/hassecondarynav}}

                {{> core/full_header }}
                <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                    {{{ maincontent }}}
                </section>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
</div>
`,
};

export const CORPORATE_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Corporate Enterprise L&D Portal with Compliance Status Bar
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <div id="page" class="flex-grow-1 d-flex flex-column" style="padding-top: var(--boost-navbar-height, 60px);">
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
            {{#hascourseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block" aria-label="Training Modules">
                    <div class="small text-uppercase fw-bold text-body-secondary mb-2 d-flex align-items-center gap-1">
                        {{#pix}} lucide/clipboard-check, core {{/pix}} <span>Training Modules</span>
                    </div>
                    <nav class="nav flex-column gap-1">
                        {{#courseindexitems}}
                            <a class="nav-link py-2 px-2 rounded small {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">{{title}}</a>
                        {{/courseindexitems}}
                    </nav>
                </aside>
            {{/hascourseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                    {{#hassecondarynav}}
                        <div class="secondary-navigation border-bottom mb-3">
                            <ul class="nav nav-tabs border-0">
                                {{#secondarynavitems}}
                                    <li class="nav-item">
                                        <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                                    </li>
                                {{/secondarynavitems}}
                            </ul>
                        </div>
                    {{/hassecondarynav}}

                    {{> core/full_header }}
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ maincontent }}}
                    </section>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>
        </div>
    </div>
</div>
`,
};

export const HIGH_CONTRAST_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — High-Contrast WCAG AAA Low-Distraction Accessible Shell
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    <a href="#region-main" class="visually-hidden-focusable p-2 bg-primary text-white fw-bold">Skip to main content</a>
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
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
            {{#hassecondarynav}}
                <div class="secondary-navigation border-bottom mb-3">
                    <ul class="nav nav-tabs border-0">
                        {{#secondarynavitems}}
                            <li class="nav-item">
                                <a class="nav-link fw-bold {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                            </li>
                        {{/secondarynavitems}}
                    </ul>
                </div>
            {{/hassecondarynav}}

            {{> core/full_header }}
            <section id="region-main" tabindex="-1" aria-label="{{#str}} content, core {{/str}}">
                {{{ maincontent }}}
            </section>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
</div>
`,
};
