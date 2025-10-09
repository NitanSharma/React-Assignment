import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

type Artwork = {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
};

const App: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(1); 
  const [loading, setLoading] = useState(false);

  const rows = 12; 

  const fetchData = async (pageNumber: number) => {
    setLoading(true);
    const res = await fetch(`https://api.artic.edu/api/v1/artworks?page=${pageNumber}`);
    const json = await res.json();
    // console.log(json);
    setArtworks(json.data);
    setTotalRecords(json.pagination.total); 
    setLoading(false);
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  
  const onPageChange = (event: any) => {
    const newPage = event.page + 1; 
    setPage(newPage);
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-4"> Artworks Table (Server Pagination)</h2>

      <DataTable
        value={artworks}
  lazy
  paginator
  first={(page - 1) * rows}
  rows={rows}
  totalRecords={totalRecords}
  onPage={onPageChange}
  loading={loading}
  paginatorTemplate="PrevPageLink CurrentPageReport NextPageLink"
  currentPageReportTemplate="{currentPage}"
  paginatorLeft={null}
  paginatorRight={null}
  tableStyle={{ minWidth: "60rem" }}
  stripedRows
      >
        <Column field="title" header="Title" sortable></Column>
        <Column field="place_of_origin" header="Origin" sortable></Column>
        <Column field="artist_display" header="Artist" sortable></Column>
        <Column field="inscriptions" header="Inscriptions"></Column>
        <Column field="date_start" header="Start Year"></Column>
        <Column field="date_end" header="End Year"></Column>
      </DataTable>
    </div>
  );
};

export default App;
