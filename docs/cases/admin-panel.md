# Business Case: Admin Panel

Build a comprehensive admin panel with multiple sections, navigation, and data management.

## Requirements

### Core Features
1. **Navigation**
   - Sidebar navigation
   - Active section highlighting
   - Collapsible menu items
   - Breadcrumbs

2. **Dashboard Overview**
   - Statistics cards
   - Recent activity feed
   - Quick actions
   - Charts/graphs (optional)

3. **User Management**
   - User list table
   - Add/edit/delete users
   - User roles and permissions
   - Search and filter users

4. **Content Management**
   - Content list
   - Create/edit content
   - Publish/unpublish
   - Content categories

5. **Settings**
   - Application settings
   - User preferences
   - System configuration

## Implementation Guide

### Step 1: Layout Structure
```jsx
import { AppShell, Header, MainContent, VerticalContainer, HorizontalContainer } from "./seancn/components";

function AdminPanel() {
  const { active: currentSection, setActive: setSection } = useTabs(0);
  
  const sections = [
    { id: "dashboard", label: "Dashboard" },
    { id: "users", label: "Users" },
    { id: "content", label: "Content" },
    { id: "settings", label: "Settings" },
  ];
  
  return (
    <AppShell
      header={<Header left="Admin Panel" right="User Menu" />}
    >
      <HorizontalContainer>
        <Sidebar
          sections={sections}
          active={currentSection}
          onSelect={setSection}
        />
        <MainContent>
          {currentSection === 0 && <Dashboard />}
          {currentSection === 1 && <UserManagement />}
          {currentSection === 2 && <ContentManagement />}
          {currentSection === 3 && <Settings />}
        </MainContent>
      </HorizontalContainer>
    </AppShell>
  );
}
```

### Step 2: Sidebar Navigation
```jsx
import { VerticalContainer, Button } from "./seancn/components";

function Sidebar({ sections, active, onSelect }) {
  return (
    <div className="w-64 border-r bg-gray-50 p-4">
      <VerticalContainer>
        {sections.map((section, index) => (
          <Button
            key={section.id}
            onClick={() => onSelect(index)}
            className={active === index ? "bg-blue-600" : ""}
          >
            {section.label}
          </Button>
        ))}
      </VerticalContainer>
    </div>
  );
}
```

### Step 3: Dashboard Section
```jsx
import { VerticalContainer, HorizontalContainer } from "./seancn/components";

function Dashboard() {
  const stats = [
    { label: "Total Users", value: 1234 },
    { label: "Active Content", value: 567 },
    { label: "Pending Reviews", value: 89 },
  ];
  
  return (
    <VerticalContainer>
      <h1 className="text-xl font-semibold mb-4">Dashboard</h1>
      <HorizontalContainer>
        {stats.map((stat, index) => (
          <StatCard key={index} label={stat.label} value={stat.value} />
        ))}
      </HorizontalContainer>
      <RecentActivity />
    </VerticalContainer>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="flex-1 p-4 border bg-white">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
```

### Step 4: User Management
```jsx
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
  Input,
  Select,
  HorizontalContainer,
  VerticalContainer,
} from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";
import { useList } from "./seancn/hooks/useList";

function UserManagement() {
  const search = useControlled("");
  const role = useControlled("all");
  const debouncedSearch = useDebounce(search.value, 300);
  const { list: users, add, remove, update } = useList(mockUsers);
  
  const filtered = users.filter(user => {
    const matchesSearch = user.name.includes(debouncedSearch);
    const matchesRole = role.value === "all" || user.role === role.value;
    return matchesSearch && matchesRole;
  });
  
  return (
    <VerticalContainer>
      <HorizontalContainer className="justify-between">
        <h1 className="text-xl font-semibold">User Management</h1>
        <Button onClick={() => {/* Open add user modal */}}>
          Add User
        </Button>
      </HorizontalContainer>
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search users..."
        />
        <Select
          options={roleOptions}
          value={role.value}
          onChange={role.onChange}
        />
      </HorizontalContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map(user => (
            <TableRow key={user.id}>
              <TableCell>{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell>
                <HorizontalContainer>
                  <Button onClick={() => {/* Edit */}}>Edit</Button>
                  <Button onClick={() => remove(users.indexOf(user))}>
                    Delete
                  </Button>
                </HorizontalContainer>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VerticalContainer>
  );
}
```

### Step 5: Content Management
```jsx
function ContentManagement() {
  const { list: content, add, remove, update } = useList(mockContent);
  const status = useControlled("all");
  
  const filtered = content.filter(item => {
    return status.value === "all" || item.status === status.value;
  });
  
  const handlePublish = (index) => {
    update(index, { ...content[index], status: "published" });
  };
  
  return (
    <VerticalContainer>
      <HorizontalContainer className="justify-between">
        <h1 className="text-xl font-semibold">Content Management</h1>
        <Button onClick={() => {/* Open create modal */}}>
          Create Content
        </Button>
      </HorizontalContainer>
      <Select
        options={statusOptions}
        value={status.value}
        onChange={status.onChange}
      />
      <Table>
        {/* Content table */}
      </Table>
    </VerticalContainer>
  );
}
```

### Step 6: Settings Section
```jsx
import { Input, Select, Checkbox, Button, VerticalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function Settings() {
  const siteName = useControlled("My Site");
  const theme = useControlled("light");
  const notifications = useControlled(true);
  
  const handleSave = () => {
    // Save settings
    console.log({ siteName: siteName.value, theme: theme.value });
  };
  
  return (
    <VerticalContainer>
      <h1 className="text-xl font-semibold mb-4">Settings</h1>
      <div className="flex flex-col gap-4">
        <div>
          <Label>Site Name</Label>
          <Input
            value={siteName.value}
            onChange={siteName.onChange}
          />
        </div>
        <div>
          <Label>Theme</Label>
          <Select
            options={[
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ]}
            value={theme.value}
            onChange={theme.onChange}
          />
        </div>
        <div>
          <Checkbox
            checked={notifications.value}
            onChange={(e) => notifications.setValue(e.target.checked)}
          />
          <Label>Enable Notifications</Label>
        </div>
        <Button onClick={handleSave}>Save Settings</Button>
      </div>
    </VerticalContainer>
  );
}
```

## Evaluation Criteria

### Must Have
- ✅ Navigation works
- ✅ Multiple sections implemented
- ✅ Data tables work
- ✅ Search/filter works

### Should Have
- ✅ Add/edit/delete functionality
- ✅ Clean layout
- ✅ Responsive design
- ✅ State management

### Nice to Have
- ✅ Dashboard statistics
- ✅ Breadcrumbs
- ✅ Modals for forms
- ✅ Data persistence

## Time Estimate

- **Basic Version**: 90-120 minutes
- **Full Features**: 120-180 minutes
- **Polished**: 180-240 minutes

## Tips

1. Start with layout and navigation
2. Build one section at a time
3. Reuse components across sections
4. Handle state management carefully
5. Add features incrementally
6. Test navigation between sections

