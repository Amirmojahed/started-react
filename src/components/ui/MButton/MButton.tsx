import React from 'react';
import Button from '@mui/material/Button';

interface Props {
    text: string;
    onClick?: () => void;
    color?: 'primary' | 'secondary' | 'success' | 'error';
    variant?: 'contained' | 'outlined' | 'text';
}

const MyButton: React.FC<Props> = ({text, onClick, color = 'primary', variant = 'contained'}) => {
    return (
        <Button
            onClick={onClick}
            color={color}
            variant={variant}
            className="rounded-lg shadow-md transition-all hover:scale-105"
        >
            {text}
        </Button>
    );
};

export default MyButton;
