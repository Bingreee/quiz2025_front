'use client';

import Button from "@mui/material/Button";
import theme from "@/theme/theme";

export default function MUIButton() {
    return (
        <Button
            variant="contained"
            color="primary"
            onClick={() => alert("MUI Button clicked!")}
        >
            MUI Button
        </Button>
    );
}
