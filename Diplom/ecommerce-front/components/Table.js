import styled from "styled-components";

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;

  th {
    text-align: left;
    padding: 12px 0;
    border-bottom: 2px solid #eee;
    font-weight: 600;
    color: #111;
    font-size: 14px;
  }

  td {
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;
    color: #333;
    font-size: 14px;
  }

  tr:last-child td {
    border-bottom: none;
  }
`;

export default StyledTable;
