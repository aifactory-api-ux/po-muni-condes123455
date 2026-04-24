package com.muni.document.controller;

import com.muni.document.service.DocumentService;
import com.muni.document.repository.DocumentRepository;
import com.muni.shared.models.Documento;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(DocumentController.class)
class DocumentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DocumentService documentService;

    @MockBean
    private DocumentRepository documentRepository;

    private Documento testDocumento;

    @BeforeEach
    void setUp() {
        testDocumento = new Documento("1", "ficha1", "pdf", "http://test.com/doc.pdf", LocalDateTime.now());
    }

    @Test
    void uploadDocument_returnsDocumento() throws Exception {
        when(documentService.uploadDocument("ficha1", "pdf", "http://test.com/doc.pdf"))
                .thenReturn(testDocumento);

        Map<String, String> request = new HashMap<>();
        request.put("fichaId", "ficha1");
        request.put("type", "pdf");
        request.put("url", "http://test.com/doc.pdf");

        mockMvc.perform(post("/documentos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"fichaId\":\"ficha1\",\"type\":\"pdf\",\"url\":\"http://test.com/doc.pdf\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.fichaId").value("ficha1"))
                .andExpect(jsonPath("$.type").value("pdf"));
    }

    @Test
    void uploadDocument_returnsBadRequest_whenMissingFields() throws Exception {
        mockMvc.perform(post("/documentos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"fichaId\":\"ficha1\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void getDocumentos_returnsDocumentosByFicha() throws Exception {
        List<Documento> docs = Arrays.asList(testDocumento);
        when(documentService.getDocumentosByFichaId("ficha1")).thenReturn(docs);

        mockMvc.perform(get("/fichas/ficha1/documentos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void health_returnsHealthyStatus() throws Exception {
        mockMvc.perform(get("/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("healthy"))
                .andExpect(jsonPath("$.service").value("document-service"));
    }
}