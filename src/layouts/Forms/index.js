import React, { useState } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

import SoftInput from "../../components/SoftInput";

function Forms() {
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues({
      ...formValues,
      [name]: value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formValues.firstName.trim()) newErrors.firstName = "First name is required.";
    if (!formValues.lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!formValues.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      newErrors.email = "Enter a valid email.";
    }
    if (!formValues.password.trim()) newErrors.password = "Password is required.";
    if (!formValues.role.trim()) newErrors.role = "Role selection is required.";
    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log("Form Submitted", formValues);
      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  const handleReset = () => {
    setFormValues({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      role: "",
    });
    setErrors({});
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox p={3}>
              <SoftTypography
                variant="h6"
                gutterBottom
                sx={{ marginBottom: 2, fontWeight: "bold" }}
              >
                Authors Table Form
              </SoftTypography>
              <form onSubmit={handleSubmit}>
                <Grid container columnSpacing={2}>
                  <Grid item xs={12} sm={3}>
                    <SoftBox> {/* Adjusted margin-bottom */}
                      <SoftBox  ml={0.5}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                          First Name
                        </SoftTypography>
                      </SoftBox>
                      <SoftInput
                        type="text"
                        name="firstName"
                        value={formValues.firstName}
                        onChange={handleInputChange}
                        placeholder="First Name"
                        error={Boolean(errors.firstName)}
                      />
                      {errors.firstName && (
                        <SoftTypography color="error" variant="caption">
                          {errors.firstName}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <SoftBox mb={2}>
                      <SoftBox  ml={0.5}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                          Last Name
                        </SoftTypography>
                      </SoftBox>
                      <SoftInput
                        type="text"
                        name="lastName"
                        value={formValues.lastName}
                        onChange={handleInputChange}
                        placeholder="Last Name"
                        error={Boolean(errors.lastName)}
                      />
                      {errors.lastName && (
                        <SoftTypography color="error" variant="caption">
                          {errors.lastName}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <SoftBox mb={2}>
                      <SoftBox  ml={0.5}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                          Email
                        </SoftTypography>
                      </SoftBox>
                      <SoftInput
                        type="email"
                        name="email"
                        value={formValues.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                        error={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <SoftTypography color="error" variant="caption">
                          {errors.email}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <SoftBox mb={2}>
                      <SoftBox ml={0.5}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                          Password
                        </SoftTypography>
                      </SoftBox>
                      <SoftInput
                        type="password"
                        name="password"
                        value={formValues.password}
                        onChange={handleInputChange}
                        placeholder="Password"
                        error={Boolean(errors.password)}
                      />
                      {errors.password && (
                        <SoftTypography color="error" variant="caption">
                          {errors.password}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <SoftBox mb={1}> {/* Adjusted margin-bottom */}
                      <SoftBox ml={0.5}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                          Role
                        </SoftTypography>
                      </SoftBox>
                      <Select
                        name="role"
                        value={formValues.role}
                        onChange={handleInputChange}
                        fullWidth
                        displayEmpty
                        error={Boolean(errors.role)}
                      >
                        <MenuItem value="" disabled>
                          Select Role
                        </MenuItem>
                        <MenuItem value="Admin">Admin</MenuItem>
                        <MenuItem value="Editor">Editor</MenuItem>
                        <MenuItem value="Viewer">Viewer</MenuItem>
                      </Select>
                      {errors.role && (
                        <SoftTypography color="error" variant="caption">
                          {errors.role}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </Grid>
                  <Grid item xs={12}>
                    <Box display="flex" justifyContent="flex-end" mt={2}>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        style={{ marginRight: "8px" }}
                      >
                        Submit
                      </Button>
                      <Button variant="outlined" color="secondary" onClick={handleReset}>
                        Reset
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            </SoftBox>
          </Card>
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Forms;
