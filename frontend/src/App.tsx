import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
} from "@mui/material";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Alert } from "@mui/material";
import { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  type Project,
} from "./services/projectService";
import { getRequirements, createRequirement, type Requirement } from "./services/requirementServices";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

const navigation = [
  { label: "Overview", icon: <DashboardRoundedIcon />, active: true },
  { label: "Projects", icon: <FolderOutlinedIcon /> },
  { label: "Requirements", icon: <DescriptionOutlinedIcon /> },
  { label: "Test Cases", icon: <BugReportOutlinedIcon /> },
  { label: "Test Runs", icon: <PlayCircleOutlineRoundedIcon /> },
  { label: "Reports", icon: <AssessmentOutlinedIcon /> },
];

const testRuns = [
  {
    name: "Login Authentication",
    project: "Web Application",
    date: "Today, 10:30 AM",
    status: "Passed",
    tests: "24 / 24",
  },
  {
    name: "User Registration",
    project: "Web Application",
    date: "Today, 09:45 AM",
    status: "Failed",
    tests: "18 / 22",
  },
  {
    name: "Payment Workflow",
    project: "E-commerce",
    date: "Yesterday, 04:20 PM",
    status: "Passed",
    tests: "16 / 16",
  },
  {
    name: "Profile Management",
    project: "Web Application",
    date: "Yesterday, 02:15 PM",
    status: "Running",
    tests: "8 / 12",
  },
];

const stats = [
  {
    title: "Total Test Cases",
    value: "248",
    subtitle: "Across all projects",
    icon: <BugReportOutlinedIcon />,
    color: "#818cf8",
  },
  {
    title: "Passed Tests",
    value: "186",
    subtitle: "75% of total tests",
    icon: <CheckCircleRoundedIcon />,
    color: "#34d399",
  },
  {
    title: "Failed Tests",
    value: "32",
    subtitle: "Needs attention",
    icon: <ErrorOutlineRoundedIcon />,
    color: "#fb7185",
  },
  {
    title: "Pending Tests",
    value: "30",
    subtitle: "Awaiting execution",
    icon: <PendingActionsRoundedIcon />,
    color: "#fbbf24",
  },
];

function App() {
  const [openProjectDialog, setOpenProjectDialog] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activePage, setActivePage] = useState("Overview");
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [openRequirementDialog, setOpenRequirementDialog] = useState(false);
  const [requirementTitle, setRequirementTitle] = useState("");
  const [requirementDescription, setRequirementDescription] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [requirementPriority, setRequirementPriority] = useState("Medium");
  const [requirementStatus, setRequirementStatus] = useState("Draft");

  useEffect(() => {
    loadProjects();
    loadRequirements();   
  }, []);

  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      console.error("Failed to load projects:", err);
    }
  };

  const loadRequirements = async () => {
    try {
      const data = await getRequirements();
      setRequirements(data);
    } catch (err) {
      console.error("Failed to load requirements:", err);
    }
  };

const handleCreateRequirement = async () => {
  if (!selectedProjectId) {
    setError("Please select a project.");
    return;
  }

  if (!requirementTitle.trim() || !requirementDescription.trim()) {
    setError("Please enter the requirement title and description.");
    return;
  }

  try {
    setLoading(true);
    setError("");
    setSuccess("");

    await createRequirement({
      project_id: selectedProjectId,
      title: requirementTitle.trim(),
      description: requirementDescription.trim(),
      priority: requirementPriority,
      status: requirementStatus,
    });

    setSuccess("Requirement created successfully!");

    setRequirementTitle("");
    setRequirementDescription("");
    setRequirementPriority("Medium");
    setRequirementStatus("Draft");

    await loadRequirements();

    setTimeout(() => {
      setOpenRequirementDialog(false);
      setSuccess("");
    }, 1000);
  } catch (err) {
    console.error("Requirement creation failed:", err);
    setError("Unable to create requirement. Please try again.");
  } finally {
    setLoading(false);
  }
};


  const handleCreateProject = async () => {
    if (!projectName.trim()) {
      setError("Please enter a project name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await createProject({
        name: projectName.trim(),
        description: projectDescription.trim(),
      });

      setSuccess("Project created successfully!");

      setProjectName("");
      setProjectDescription("");

      await loadProjects();

      setTimeout(() => {
        setOpenProjectDialog(false);
        setSuccess("");
      }, 1000);
    } catch (err) {
      console.error("Project creation failed:", err);
      setError("Unable to create project. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box className="app-shell">
      <Box className="sidebar">
        <Box className="brand">
          <Avatar className="brand-avatar">
            <AutoAwesomeRoundedIcon />
          </Avatar>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 19 }}>
              TestPilot AI
            </Typography>
            <Typography className="brand-subtitle">
              Intelligent Testing Platform
            </Typography>
          </Box>
        </Box>

        <Typography className="nav-heading">WORKSPACE</Typography>

        <Box className="nav-list">
          {navigation.map((item) => (
            <Box
              key={item.label}
              className={`nav-item ${activePage === item.label ? "active" : ""}`}
              onClick={() => setActivePage(item.label)}
              sx={{ cursor: "pointer" }}
            >
              {item.icon}
              <Typography className="nav-label">
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Divider className="sidebar-divider" />

        <Box className="settings-item">
          <SettingsOutlinedIcon />
          <Typography className="nav-label">Settings</Typography>
        </Box>

        <Box className="assistant-card">
          <AutoAwesomeRoundedIcon className="assistant-icon" />
          <Typography sx={{ fontWeight: 700, fontSize: 13, mt: 1 }}>
            AI Testing Assistant
          </Typography>
          <Typography className="muted-text">
            Your intelligent testing companion.
          </Typography>
        </Box>
      </Box>

      <Box component="main" className="main-content">
        <Box className="page-header">
  <Box>
    <Typography className="page-title">
      {activePage}
    </Typography>
    <Typography className="muted-text">
      {activePage === "Projects"
        ? "Manage your testing projects."
        : "Monitor your software testing activities."}
    </Typography>
  </Box>

  <Button
    variant="contained"
    startIcon={<AddRoundedIcon />}
    className="primary-button"
    onClick={() => {
      setError("");
      setSuccess("");
      setOpenProjectDialog(true);
    }}
  >
    New Project
  </Button>
</Box>
{activePage === "Requirements" ? (
  <Box sx={{ mt: 3 }}>
    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
      <Button
        variant="contained"
        startIcon={<AddRoundedIcon />}
        onClick={() => {
          setError("");
          setSuccess("");
          setOpenRequirementDialog(true);
        }}
      >
        Add Requirement
      </Button>
    </Box>

    {requirements.length > 0 ? (
<TableContainer
  component={Card}
  className="panel-card"
  sx={{
    bgcolor: "#1e293b",
    color: "#f8fafc",
  }}
>        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Requirement</TableCell>
              <TableCell>Project</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {requirements.map((requirement) => (
              <TableRow key={requirement.id}>
                <TableCell>
                  <Typography sx={{ fontWeight: 600 }}>
                    {requirement.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {requirement.description}
                  </Typography>
                </TableCell>

                <TableCell>
                  {projects.find(
                    (project) => project.id === requirement.project_id
                  )?.name || "Unknown Project"}
                </TableCell>

                <TableCell>
                  <Chip
                    label={requirement.priority}
                    size="small"
                    color={
                      requirement.priority === "High"
                        ? "error"
                        : requirement.priority === "Medium"
                        ? "warning"
                        : "success"
                    }
                  />
                </TableCell>

                <TableCell>
                  <Chip
                    label={requirement.status}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    ) : (
      <Typography color="text.secondary">
        No requirements found. Add your first requirement!
      </Typography>
    )}
  </Box>
) : activePage === "Projects" ? (  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: 3,
      mt: 3,
    }}
  >
    {projects.length > 0 ? (
      projects.map((project) => (
        <Box
          key={project.id}
          sx={{
            p: 3,
            borderRadius: 3,
            bgcolor: "black",
            border: "1px solid white",
            borderColor: "divider",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {project.name}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {project.description || "No description provided."}
          </Typography>
        </Box>
      ))
    ) : (
      <Typography color="text.secondary">
        No projects found. Create your first project!
      </Typography>
    )}
  </Box>
) : (
  <>
        <Box className="page-header">
          <Box>
            <Typography className="page-title">
              Overview
            </Typography>
            <Typography className="muted-text">
              Monitor your software testing activities.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            className="primary-button"
            onClick={() => setOpenProjectDialog(true)}
          >
            New Project
          </Button>
        </Box>

        <Box className="welcome-banner">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AutoAwesomeRoundedIcon className="assistant-icon" />
            <Typography className="banner-label">
              TESTPILOT AI WORKSPACE
            </Typography>
          </Box>

          <Typography
            variant="h5"
            sx={{ fontWeight: 800, mt: 1.5 }}
          >
            Welcome to TestPilot AI
          </Typography>

          <Typography className="banner-description">
            Generate test cases, automate testing and analyze failures
            with AI assistance.
          </Typography>
        </Box>
         <Box className="stats-grid">
          {stats.map((stat) => (
            <Card className="stat-card" key={stat.title}>
              <CardContent className="stat-content">
                <Box className="stat-heading">
                  <Typography className="stat-title">
                    {stat.title}
                  </Typography>
                  <Box sx={{ color: stat.color }}>
                    {stat.icon}
                  </Box>
                </Box>

                <Typography className="stat-value">
                  {stat.value}
                </Typography>

                <Typography className="muted-text">
                  {stat.subtitle}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Box className="performance-grid">
          <Card className="panel-card">
            <CardContent>
              <Typography className="section-title">
                Testing Performance
              </Typography>
              <Typography className="muted-text">
                Overall test execution summary
              </Typography>

              <Box sx={{ mt: 3 }}>
                <Box className="progress-heading">
                  <Typography className="muted-text">
                    Test success rate
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: 13 }}>
                    75%
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={75}
                  className="success-progress"
                />
              </Box>

              <Box className="performance-stats">
                <Box>
                  <Typography className="passed-value">186</Typography>
                  <Typography className="muted-text">Passed</Typography>
                </Box>
                <Box>
                  <Typography className="failed-value">32</Typography>
                  <Typography className="muted-text">Failed</Typography>
                </Box>
                <Box>
                  <Typography className="pending-value">30</Typography>
                  <Typography className="muted-text">Pending</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card className="panel-card">
            <CardContent>
              <Typography className="section-title">
                AI Assistant
              </Typography>

              <Box className="assistant-content">
                <AutoAwesomeRoundedIcon className="assistant-icon" />
                <Typography sx={{ fontWeight: 700, fontSize: 13, mt: 1 }}>
                  Ready to assist
                </Typography>
                <Typography className="muted-text">
                  Generate test scenarios from your application
                  requirements using AI.
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="outlined"
                className="secondary-button"
              >
                Explore AI Testing
              </Button>
            </CardContent>
          </Card>
        </Box>

        <Card className="panel-card recent-card">
          <CardContent>
            <Box className="recent-heading">
              <Box>
                <Typography className="section-title">
                  Recent Test Runs
                </Typography>
                <Typography className="muted-text">
                  Latest execution activity
                </Typography>
              </Box>

              <Button className="text-button">View all</Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {["Test Suite", "Project", "Date", "Results", "Status"].map(
                      (heading) => (
                        <TableCell className="table-heading" key={heading}>
                          {heading}
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {testRuns.map((run) => (
                    <TableRow key={run.name}>
                      <TableCell className="table-primary">
                        {run.name}
                      </TableCell>
                      <TableCell className="table-secondary">
                        {run.project}
                      </TableCell>
                      <TableCell className="table-secondary">
                        {run.date}
                      </TableCell>
                      <TableCell className="table-primary">
                        {run.tests}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={run.status}
                          size="small"
                          className={`status-chip ${run.status.toLowerCase()}`}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        <Typography className="footer-text">
          TestPilot AI · AI-powered Software Testing Assistant
        </Typography>
      </>
        )}
      </Box>
      <Dialog
        open={openProjectDialog}
        onClose={() => {
          if (!loading) setOpenProjectDialog(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Create New Project</DialogTitle>

        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mt: 1, mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mt: 1, mb: 2 }}>
              {success}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Project Name"
            margin="normal"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
          />

          <TextField
            fullWidth
            label="Project Description"
            margin="normal"
            multiline
            rows={3}
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpenProjectDialog(false)}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleCreateProject}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Project"}
          </Button>
        </DialogActions>
      </Dialog>
      
<Dialog
  open={openRequirementDialog}
  onClose={() => {
    if (!loading) setOpenRequirementDialog(false);
  }}
  fullWidth
  maxWidth="sm"
>
  <DialogTitle>Add New Requirement</DialogTitle>

  <DialogContent>
    {error && (
      <Alert severity="error" sx={{ mt: 1, mb: 2 }}>
        {error}
      </Alert>
    )}

    {success && (
      <Alert severity="success" sx={{ mt: 1, mb: 2 }}>
        {success}
      </Alert>
    )}

    <TextField
      select
      fullWidth
      label="Select Project"
      margin="normal"
      value={selectedProjectId}
      onChange={(e) => setSelectedProjectId(e.target.value)}
    >
      {projects.map((project) => (
        <MenuItem key={project.id} value={project.id}>
          {project.name}
        </MenuItem>
      ))}
    </TextField>

    <TextField
      fullWidth
      label="Requirement Title"
      margin="normal"
      value={requirementTitle}
      onChange={(e) => setRequirementTitle(e.target.value)}
    />

    <TextField
      fullWidth
      label="Requirement Description"
      margin="normal"
      multiline
      rows={3}
      value={requirementDescription}
      onChange={(e) => setRequirementDescription(e.target.value)}
    />

    <TextField
      select
      fullWidth
      label="Priority"
      margin="normal"
      value={requirementPriority}
      onChange={(e) => setRequirementPriority(e.target.value)}
    >
      <MenuItem value="High">High</MenuItem>
      <MenuItem value="Medium">Medium</MenuItem>
      <MenuItem value="Low">Low</MenuItem>
    </TextField>

    <TextField
      select
      fullWidth
      label="Status"
      margin="normal"
      value={requirementStatus}
      onChange={(e) => setRequirementStatus(e.target.value)}
    >
      <MenuItem value="Draft">Draft</MenuItem>
      <MenuItem value="Approved">Approved</MenuItem>
      <MenuItem value="In Progress">In Progress</MenuItem>
    </TextField>
  </DialogContent>

  <DialogActions>
    <Button
      onClick={() => setOpenRequirementDialog(false)}
      disabled={loading}
    >
      Cancel
    </Button>

    <Button
      variant="contained"
      onClick={handleCreateRequirement}
      disabled={loading}
    >
      {loading ? "Saving..." : "Save Requirement"}
    </Button>
  </DialogActions>
</Dialog>

    </Box>
  );
}

export default App;
