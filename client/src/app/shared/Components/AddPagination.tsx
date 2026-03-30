import { Box, Pagination, Typography } from "@mui/material";
import { Pagination as PaginationType } from "../../models/pagination";

type Props = {
  metadata: PaginationType;
  onPageChange: (page: number) => void;
};

export default function AddPagination({ metadata, onPageChange }: Props) {
  const { currentPage, totalCount, totalPages, pageSize } = metadata;

  const startItem = (currentPage - 1) * pageSize;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      marginTop={3}
    >
      <Typography>
        Display {startItem} - {endItem} of {totalCount} items
      </Typography>{" "}
      <Pagination
        color="secondary"
        size="large"
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
      />
    </Box>
  );
}
