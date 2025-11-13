import { useState } from "react";
import {
  AppShell,
  Header,
  MainContent,
  VerticalContainer,
  HorizontalContainer,
  Input,
  Select,
  Checkbox,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "./seancn/components";
import { useDebounce } from "./seancn/hooks/useDebounce";

/**
 * Demo asset search page showcasing seancn components.
 */
export function AssetSearch() {
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [approvedOnly, setApprovedOnly] = useState(false);

  const debouncedSearch = useDebounce(searchText, 300);

  // Mock data
  const mockAssets = [
    { id: "1", name: "Chair Model", type: "furniture", status: "approved" },
    { id: "2", name: "Table Asset", type: "furniture", status: "pending" },
    { id: "3", name: "Lamp Base", type: "lighting", status: "approved" },
    { id: "4", name: "Sofa Frame", type: "furniture", status: "rejected" },
  ];

  const typeOptions = [
    { label: "All Types", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
  ];

  const statusOptions = [
    { label: "All Status", value: "all" },
    { label: "Approved", value: "approved" },
    { label: "Pending", value: "pending" },
    { label: "Rejected", value: "rejected" },
  ];

  const filteredAssets = mockAssets.filter((asset) => {
    const matchesSearch =
      debouncedSearch === "" ||
      asset.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesType = typeFilter === "all" || asset.type === typeFilter;
    const matchesStatus = statusFilter === "all" || asset.status === statusFilter;
    const matchesApproved = !approvedOnly || asset.status === "approved";

    return matchesSearch && matchesType && matchesStatus && matchesApproved;
  });

  return (
    <AppShell
      header={
        <Header
          left={<div className="text-sm font-medium">Asset Search</div>}
          right={<div className="text-xs text-gray-600">Demo</div>}
        />
      }
    >
      <MainContent>
        <VerticalContainer>
          <HorizontalContainer>
            <div className="flex-1">
              <Input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search assets..."
              />
            </div>
            <Select
              options={typeOptions}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
            <div className="flex items-center gap-2">
              <Checkbox
                checked={approvedOnly}
                onChange={(e) => setApprovedOnly(e.target.checked)}
              />
              <span className="text-sm">Approved only</span>
            </div>
          </HorizontalContainer>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>{asset.id}</TableCell>
                  <TableCell>{asset.name}</TableCell>
                  <TableCell>{asset.type}</TableCell>
                  <TableCell>{asset.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </VerticalContainer>
      </MainContent>
    </AppShell>
  );
}

