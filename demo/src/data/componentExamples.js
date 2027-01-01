// Templates shared by the Markdown reference and the live editor. The editor
// clones each initial state before mounting, so edits cannot affect other previews.
const sample = (template, state) => ({ template, state })
const columns = sample(`<FluentRow :gutter="12">
  <FluentCol :span="8">Files</FluentCol>
  <FluentCol :span="16">Preview</FluentCol>
</FluentRow>`)

export const componentExamples = {
  FluentAnimatedIcon: sample('<FluentAnimatedIcon trigger="hover"><FluentIcon icon="heart-20-regular" /></FluentAnimatedIcon>'),
  FluentAppBarButton: sample('<FluentAppBarButton icon="save-20-regular" label="Save" />'),
  FluentAppBarSeparator: sample(`<FluentSpace>
  <FluentAppBarButton label="Save" />
  <FluentAppBarSeparator />
  <FluentAppBarButton label="Print" />
</FluentSpace>`),
  FluentAppBarToggleButton: sample('<FluentAppBarToggleButton v-model="state.pinned" icon="pin-20-regular" label="Pin" />', { pinned: false }),
  FluentAutoSuggestBox: sample(`<FluentAutoSuggestBox v-model="state.city" label="City" :suggestions="['Paris', 'Parma', 'Prague']" />`, { city: '' }),
  FluentBackToTop: sample(`<div id="chapters" style="height:160px;overflow:auto">
  <p v-for="n in 30" :key="n">Chapter {{ n }}</p>
</div>
<FluentBackToTop target="#chapters" :visibility-height="80" />`),
  FluentBreadcrumbBar: sample(`<FluentBreadcrumbBar :items="[{ label: 'Files' }, { label: 'Downloads' }]" />`),
  FluentButton: sample('<FluentButton variant="primary" @click="state.count++">Save · {{ state.count }}</FluentButton>', { count: 0 }),
  FluentCalendarView: sample('<FluentCalendarView v-model="state.dates" selection-mode="range" />', { dates: [] }),
  FluentCanvas: sample(`<FluentCanvas :width="220" :height="100" background="var(--bg-hover)">
  <FluentButton style="position:absolute;left:24px;top:16px">Save</FluentButton>
</FluentCanvas>`),
  FluentCard: sample('<FluentCard hoverable>Project notes</FluentCard>'),
  FluentCheckBox: sample('<FluentCheckBox v-model="state.checked" label="Remember this device" />', { checked: true }),
  FluentCol: columns,
  FluentConnectedAnimation: sample(`<FluentConnectedAnimation :transition-key="state.expanded" style="width:100%">
  <div data-connected="cover" :style="{
    width: state.expanded ? '100%' : '72px', height: state.expanded ? '144px' : '54px',
    background: 'linear-gradient(135deg, #75c4c1, #38477d)', borderRadius: '8px'
  }"></div>
</FluentConnectedAnimation>
<FluentButton type="button" @click="state.expanded = !state.expanded">{{ state.expanded ? 'Back' : 'Expand' }}</FluentButton>`, { expanded: false }),
  FluentColorPicker: sample('<FluentColorPicker v-model="state.color" label="Accent" />', { color: '#8661c5' }),
  FluentControlExample: sample(`<FluentControlExample header-text="Button">
  <template #example><FluentButton>Save</FluentButton></template>
</FluentControlExample>`),
  FluentDatePicker: sample('<FluentDatePicker v-model="state.date" label="Start date" />', { date: '2027-01-01' }),
  FluentDescriptions: sample(`<FluentDescriptions title="File" :items="[{ label: 'Name', value: 'Notes.txt' }, { label: 'Size', value: '4 KB' }]" />`),
  FluentDivider: sample('<FluentStackPanel>Today<FluentDivider />Yesterday</FluentStackPanel>'),
  FluentDropDownButton: sample(`<FluentDropDownButton :label="state.format" :items="[{ label: 'PDF' }, { label: 'PNG' }]"
  @select="state.format = $event.label" />`, { format: 'Export' }),
  FluentEmptyState: sample('<FluentEmptyState title="No files" description="Drop a file here to get started." />'),
  FluentExpander: sample('<FluentExpander v-model="state.open" header="Details">Last saved at 09:30</FluentExpander>', { open: false }),
  FluentFilePicker: sample(`<FluentFilePicker v-model="state.files" label="Attachments" multiple />
<output>{{ state.files.length }} selected</output>`, { files: [] }),
  FluentFloatButton: sample(`<FluentFloatButton aria-label="Create" :menu-items="[{ label: 'Folder' }, { label: 'File' }]"
  @menu-click="state.kind = $event.label" />
<output>{{ state.kind }}</output>`, { kind: 'Create…' }),
  FluentFlipView: sample(`<FluentFlipView v-model="state.index" :items="['Spring', 'Summer', 'Autumn']" style="height:160px;width:100%">
  <template #default="{ item }">{{ item }}</template>
</FluentFlipView>`, { index: 0 }),
  FluentFlyout: sample(`<FluentFlyout title="File info">
  <template #trigger><FluentButton>Details</FluentButton></template>
  Notes.txt · 4 KB
</FluentFlyout>`),
  FluentGrid: sample(`<FluentGrid :columns="2" :column-spacing="12">
  <FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton>
</FluentGrid>`),
  FluentGridView: sample(`<FluentGridView v-model:selected-items="state.selected" :columns="2" selection-mode="multiple"
  :items="[{ id: 1, label: 'Inbox' }, { id: 2, label: 'Archive' }]">
  <template #default="{ item }">{{ item.label }}</template>
</FluentGridView>`, { selected: [] }),
  FluentHorizontalScrollContainer: sample(`<FluentHorizontalScrollContainer style="width:260px">
  <FluentButton v-for="n in 12" :key="n">File {{ n }}</FluentButton>
</FluentHorizontalScrollContainer>`),
  FluentHyperlinkButton: sample('<FluentHyperlinkButton href="https://vuejs.org/" label="Vue" target="_blank" />'),
  FluentIcon: sample('<FluentIcon icon="home-20-regular" :width="24" />'),
  FluentImage: sample('<FluentImage src="/images/Cyrene01.webp" alt="Cyrene" :width="240" />'),
  FluentImageViewer: sample('<FluentImageViewer src="/images/Cyrene01.webp" alt="Cyrene" :width="240" clickable />'),
  FluentInfoBadge: sample('<FluentInfoBadge :value="12" severity="attention" />'),
  FluentInfoBar: sample(`<FluentInfoBar v-model="state.visible" title="Saved" severity="success" />
<FluentButton v-if="!state.visible" @click="state.visible = true">Show message</FluentButton>`, { visible: true }),
  FluentInput: sample('<FluentInput v-model="state.name" label="Name" />', { name: 'Ada' }),
  FluentItemsRepeater: sample(`<FluentItemsRepeater :items="['Inbox', 'Sent', 'Archive']">
  <template #default="{ item, index }">{{ index + 1 }}. {{ item }}</template>
</FluentItemsRepeater>`),
  FluentItemsView: sample(`<FluentItemsView v-model:selected-items="state.selected" selection-mode="multiple"
  :items="[{ id: 1, label: 'Drafts' }, { id: 2, label: 'Sent' }]" />`, { selected: [] }),
  FluentListBox: sample(`<FluentListBox v-model="state.format" :items="['PNG', 'JPEG', 'WebP']" />`, { format: 'PNG' }),
  FluentLiquidGlass: sample('<FluentLiquidGlass radius="16px" style="padding:24px">Glass</FluentLiquidGlass>'),
  FluentListView: sample(`<FluentListView v-model:selected-items="state.selected" selection-mode="multiple"
  :items="[{ id: 1, label: 'Inbox' }, { id: 2, label: 'Sent' }]">
  <template #default="{ item }">{{ item.label }}</template>
</FluentListView>`, { selected: [] }),
  FluentMaterialBackdrop: sample('<FluentMaterialBackdrop material="acrylic" style="padding:24px">Acrylic</FluentMaterialBackdrop>'),
  FluentMediaPlayerElement: sample('<FluentMediaPlayerElement src="/loop.mp4" poster="/images/Cyrene01.webp" muted />'),
  FluentMenuBar: sample(`<FluentMenuBar :items="[{ label: 'File', children: [{ label: 'Save' }, { label: 'Print' }] }]"
  @item-click="state.command = $event.label" />
<output>{{ state.command }}</output>`, { command: '' }),
  FluentNavigationView: sample(`<FluentNavigationView :menu-items="[{ id: 'home', label: 'Home', to: '/' }]" style="height:200px">
  Dashboard
</FluentNavigationView>`),
  FluentNumberBox: sample('<FluentNumberBox v-model="state.copies" label="Copies" :min="1" :max="99" />', { copies: 2 }),
  FluentPageHeader: sample('<FluentPageHeader title="Downloads" description="Recently saved files" />'),
  FluentPasswordBox: sample('<FluentPasswordBox v-model="state.password" label="Password" show-reveal-button />', { password: '' }),
  FluentPageTransition: sample(`<FluentButton @click="state.details = !state.details">Switch page</FluentButton>
<FluentPageTransition effect="slide" :reverse="!state.details">
  <section :key="state.details ? 'details' : 'list'">{{ state.details ? 'Details' : 'List' }}</section>
</FluentPageTransition>`, { details: false }),
  FluentParallaxView: sample('<FluentParallaxView :speed="0.35"><h2>Gallery</h2></FluentParallaxView>'),
  FluentPersonPicture: sample('<FluentPersonPicture display-name="Ada Lovelace" :size="56" />'),
  FluentPipsPager: sample('<FluentPipsPager v-model="state.index" :total-pages="8" />', { index: 1 }),
  FluentPivot: sample(`<FluentPivot v-model="state.index" :items="[{ label: 'Files' }, { label: 'History' }]">
  <template #tab-0>Notes.txt</template>
  <template #tab-1>Saved at 09:30</template>
</FluentPivot>`, { index: 0 }),
  FluentPivotItem: sample(`<FluentPivot v-model="state.index" :items="[{ key: 'day', label: 'Day' }, { key: 'week', label: 'Week' }]">
  <FluentPivotItem item-key="day">Today</FluentPivotItem>
  <FluentPivotItem item-key="week">This week</FluentPivotItem>
</FluentPivot>`, { index: 0 }),
  FluentPopup: sample(`<FluentButton id="popup-trigger" @click="state.open = true">Details</FluentButton>
<FluentPopup v-model="state.open" target="#popup-trigger">Notes.txt · 4 KB</FluentPopup>`, { open: false }),
  FluentProgressBar: sample('<FluentProgressBar :value="68" style="width:240px" />'),
  FluentProgressRing: sample('<FluentProgressRing :indeterminate="false" :value="68" :size="48" />'),
  FluentPullToRefresh: sample(`<FluentPullToRefresh @refresh="done => { state.count++; done() }">
  Pull down to refresh · {{ state.count }}
</FluentPullToRefresh>`, { count: 0 }),
  FluentRadioButton: sample(`<FluentRadioButton v-model="state.unit" :items="['px', 'rem']" label="Unit" />`, { unit: 'px' }),
  FluentRating: sample('<FluentRating v-model="state.stars" caption="Rate this article" />', { stars: 4 }),
  FluentRelativePanel: sample(`<FluentRelativePanel :padding="24" background="var(--bg-hover)">
  Notes.txt
  <FluentInfoBadge :value="2" style="position:absolute;right:0;top:0" />
</FluentRelativePanel>`),
  FluentRepeatButton: sample('<FluentRepeatButton @click="state.count++">Hold to add · {{ state.count }}</FluentRepeatButton>', { count: 0 }),
  FluentResult: sample('<FluentResult status="success" title="Upload complete" description="3 files added." />'),
  FluentRichTextBlock: sample('<FluentRichTextBlock selectable>Saved as <strong>Notes.txt</strong></FluentRichTextBlock>'),
  FluentRow: columns,
  FluentScrollBar: sample(`<FluentScrollBar v-model:value="state.offset" orientation="horizontal" :viewport-size="25" style="width:240px" />
<output>{{ Math.round(state.offset) }}</output>`, { offset: 20 }),
  FluentScrollViewer: sample(`<FluentScrollViewer style="height:150px">
  <p v-for="n in 30" :key="n">Line {{ n }}</p>
</FluentScrollViewer>`),
  FluentSegmented: sample(`<FluentSegmented v-model="state.index" :items="[{ label: 'List' }, { label: 'Grid' }]" />`, { index: 0 }),
  FluentSelect: sample(`<FluentSelect v-model="state.size" :options="[{label:'Small',value:'s'}, {label:'Large',value:'l'}]" label="Size" />`, { size: 's' }),
  FluentSelectorBar: sample(`<FluentSelectorBar v-model="state.index" :items="[{ label: 'All' }, { label: 'Favorites' }]" />`, { index: 0 }),
  FluentSelectorBarItem: sample(`<FluentSelectorBar v-model="state.view">
  <FluentSelectorBarItem item-key="all" label="All" />
  <FluentSelectorBarItem item-key="favorites" label="Favorites" />
</FluentSelectorBar>`, { view: 'all' }),
  FluentSemanticZoom: sample(`<FluentSemanticZoom v-model="state.detail" style="height:160px;width:100%">
  <template #zoomed-in>Ada · Alan · Anna</template>
  <template #zoomed-out>A–Z</template>
</FluentSemanticZoom>`, { detail: true }),
  FluentSettingsCard: sample(`<FluentSettingsCard title="Notifications">
  <template #action><FluentToggleSwitch v-model="state.enabled" label="Email" /></template>
</FluentSettingsCard>`, { enabled: true }),
  FluentSkeleton: sample('<FluentSkeleton width="180px" height="20px" animated />'),
  FluentSlider: sample('<FluentSlider v-model="state.volume" label="Volume" style="width:240px" />', { volume: 60 }),
  FluentSpace: sample('<FluentSpace :size="12"><FluentButton>Save</FluentButton><FluentButton>Cancel</FluentButton></FluentSpace>'),
  FluentSplitButton: sample(`<FluentSplitButton label="Save" :items="[{ label: 'Save as' }, { label: 'Save a copy' }]"
  @click="state.action = 'Save'" @select="state.action = $event.label" />
<output>{{ state.action }}</output>`, { action: '' }),
  FluentSplitView: sample(`<FluentSplitView :pane-width="112" :is-pane-open="state.open" style="height:160px;width:100%">
  <template #pane>Folders</template>
  <FluentButton @click="state.open = !state.open">Toggle pane</FluentButton>
</FluentSplitView>`, { open: true }),
  FluentStackPanel: sample('<FluentStackPanel :spacing="12"><span>One</span><span>Two</span></FluentStackPanel>'),
  FluentStatistics: sample('<FluentStatistics title="Downloads" :value="1284" trend="up" trend-value="12%" />'),
  FluentSwipeControl: sample(`<FluentSwipeControl :right-actions="[{ id: 'archive', label: 'Archive' }]" @action="state.archived = true">
  {{ state.archived ? 'Archived' : 'Swipe left' }}
</FluentSwipeControl>`, { archived: false }),
  FluentTabs: sample(`<FluentTabs v-model="state.tab" :tabs="[{ label: 'Inbox', value: 'inbox' }, { label: 'Sent', value: 'sent' }]">
  <template #inbox>Received messages</template>
  <template #sent>Sent messages</template>
</FluentTabs>`, { tab: 'inbox' }),
  FluentTeachingTip: sample(`<FluentButton id="save-tip" @click="state.open = true">Shortcut</FluentButton>
<FluentTeachingTip v-model="state.open" target="#save-tip" title="Save">Press Ctrl+S.</FluentTeachingTip>`, { open: false }),
  FluentTextBlock: sample('<FluentTextBlock selectable>Notes.txt</FluentTextBlock>'),
  FluentTextBox: sample('<FluentTextBox v-model="state.title" label="Title" clearable />', { title: 'Notes' }),
  FluentTheme: sample('<FluentTheme theme="dark"><FluentCard>Dark theme</FluentCard></FluentTheme>'),
  FluentTimePicker: sample('<FluentTimePicker v-model="state.time" :minute-step="5" label="Reminder" />', { time: '09:30' }),
  FluentTimeline: sample(`<FluentTimeline :items="[{ title: 'Created', time: '09:00' }, { title: 'Saved', time: '09:30' }]" />`),
  FluentTitleBar: sample(`<FluentTitleBar :draggable="false" show-window-controls style="width:100%"
  @minimize="state.action = 'minimize'" @maximize="state.action = 'maximize'" @close="state.action = 'close'">
  Notes.txt
</FluentTitleBar>
<output aria-live="polite">{{ state.action }}</output>`, { action: '' }),
  FluentToggle: sample('<FluentToggle v-model="state.enabled" label="Sync" />', { enabled: false }),
  FluentToggleButton: sample('<FluentToggleButton v-model="state.pinned" label="Pin" />', { pinned: false }),
  FluentToggleSwitch: sample('<FluentToggleSwitch v-model="state.enabled" label="Notifications" />', { enabled: true }),
  FluentTooltip: sample('<FluentTooltip content="Ctrl+S"><FluentButton>Save</FluentButton></FluentTooltip>'),
  FluentTreeView: sample(`<FluentTreeView :items="[{ id: 'root', label: 'Files', children: [{ id: 'note', label: 'Notes.txt' }] }]"
  :expanded-ids="state.expanded" :selected-id="state.selected" @select="state.selected = $event.id"
  @expand="state.expanded = [$event]" @collapse="state.expanded = []" />`, { expanded: ['root'], selected: 'note' }),
  FluentVariableSizedWrapGrid: sample(`<FluentVariableSizedWrapGrid :item-width="80" :item-height="44" :spacing="8">
  <FluentButton v-for="n in 6" :key="n">{{ n }}</FluentButton>
</FluentVariableSizedWrapGrid>`),
  FluentViewbox: sample('<FluentViewbox :width="160" :height="90" stretch="uniform"><span>Fluent</span></FluentViewbox>'),
  FluentWatermark: sample('<FluentWatermark text="Draft"><div style="width:250px;height:160px">Project notes</div></FluentWatermark>'),
  FullscreenToggle: sample('<FullscreenToggle />'),
  SecondarySidebarMenu: sample(`<SecondarySidebarMenu open :items="[{ id: 'home', label: 'Home', to: '/' }]" />`),
  SplashScreen: sample(`<FluentButton @click="state.open = true">Launch</FluentButton>
<SplashScreen v-model="state.open" title="Notes" :duration="1500" />`, { open: false })
}
