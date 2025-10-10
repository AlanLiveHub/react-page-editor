
import CustomerPage from "../../../components/custom-page-editor/CustomPageEditor.js";
import { useEffect, useState } from "react";
import { useParams, useHistory} from "react-router-dom";

import { getPage, storePage, updatePage } from "../../../api/custom-pages"; // Ajuste o caminho

import { useFormik } from "formik";

import SaveIcon from '@mui/icons-material/Save';

import examplePage0 from "../../../components/custom-page-editor/editor/example-page-0.json";

import toast from 'react-hot-toast';

import {
  Modal,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
  CircularProgress,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  borderRadius: 2,
  p: 4, // padding
};

function Edition() {

  const { uuid } = useParams();
  const history = useHistory();
  
  const [currPage, setCurrPage] = useState();
  const [contentPage, setContentPage] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [pageUuid, setPageUuid] = useState(uuid);

  const [isEditing, setIsEditing] = useState(true); 

  const [modalOpen, setModalOpen] = useState(false);

  const formik = useFormik({
    initialValues: { title: "" },
    onSubmit: () => {},
  });

  useEffect(() => {
    if (uuid) {
      handleget(); 
    } else {
      setContentPage(examplePage0);
    }
  }, [uuid]);

  async function handleget() {
    console.log("==== CARREGANDO PAGINA ====");
    try {
      const response = await getPage(`/api/customer/page/${uuid}`);
      console.log('response - 2', response)

      if (response.status == "success") {
        console.log("RESPOSTA - 3:", response.data);
        if (response.data) {
          setCurrPage(JSON.parse(response.data.json_data));
          setContentPage(JSON.parse(response.data.json_data));
          // if (response.data.data.customer_name) {
            // setDataNav({
            //   title: response.data.data.customer_name,
            // });
          // }
          formik.values.title = response.data.title;
          setPageUuid(uuid);
        } else {
          // alert(response.message ? response.message : "ERRO AO caregar");
          toast.error(response.message ? response.message : "ERRO AO caregar");
        }
      } else {
        // alert("ERRO AO caregar");
        toast.error('Ocorreu um erro ao caregar.');
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message || 'Ocorreu um erro.');
    }
  };

  const validateTitle = () => {
    if (!formik.values.title) {
      return "Título é obrigatório";
    } else if (formik.values.title.length < 3) {
      return "O título deve ter no mínimo 3 caracteres";
    } else if (formik.values.title.length > 20) {
      return "O título deve ter no máximo 15 caracteres";
    }
  };

  const handleStore = async () => {
    console.log('SALVANDO...2', contentPage)
    try {
      const val = validateTitle();
      if (val) {
        alert(val);
        return;
      }
      setIsLoading(true);
      // const response = await api.post("/api/customer/page", {
      //   title: formik.values.title,
      //   json_data: JSON.stringify(contentPage),
      // });

      const response = await storePage(formik.values.title, JSON.stringify(contentPage));
      
      if (response.status == "success") {
        console.log("RESPOSTA:", response.data);
        toast.success(response.message || 'Página atualizada com sucesso!');
        // setSuccessSB(true);
        setModalOpen(false);
        // Redireciona para a rota desejada após sucesso sem recarregar a página
        setPageUuid(response.data.uuid);

        setCurrPage(contentPage);
        // window.history.replaceState(null, "", `/page-custom/${response.data.uuid}/edit`);
      } else {
        alert("ERRO AO SALVAR");
      }

    } catch (error) {
      console.error("Erro ao salvar conteúdo:", error);
      toast.error(error.message || 'Ocorreu um erro.');
    } finally {
      setIsLoading(false);
    }
  };

  const closeEdition = () => {
    console.log('Tentando fechar a edição...');

    console.log(currPage)
    console.log(contentPage)

    // Verifica se o conteúdo atual (currPage) é diferente do conteúdo salvo (contentPage)
    if (JSON.stringify(currPage) !== JSON.stringify(contentPage) ) {
      // Exibe o alerta nativo do navegador
      const userConfirmed = window.confirm(
        "Você tem alterações não salvas. Tem certeza que deseja sair sem salvar?"
      );

      // Se o usuário clicou em "OK" (true), então prossiga com a ação.
      if (userConfirmed) {
        console.log('Usuário confirmou. Fechando a edição...');
        // Coloque aqui a sua lógica para fechar a edição
        // Ex: setEditing(false); history.push('/pages');

        history.push("/pages");
      } else {
        // Se o usuário clicou em "Cancelar" (false), não faz nada.
        console.log('Usuário cancelou. A edição continua.');
      }
    } else {
      // Se não há alterações, simplesmente feche sem perguntar.
      console.log('Nenhuma alteração detectada. Fechando diretamente.');
      // Coloque aqui a sua lógica para fechar a edição
      history.push("/pages");
    }
  };

  const handleUpdate = async () => {
    console.log('Atualizar... ', contentPage)
    try {
      const val = validateTitle();
      if (val) {
        alert(val);
        return;
      }
      setIsLoading(true);
      // const response = await api.post("/api/customer/page", {
      //   title: formik.values.title,
      //   json_data: JSON.stringify(contentPage),
      // });

      const response = await updatePage(pageUuid, formik.values.title, JSON.stringify(contentPage));
      
      if (response.status == "success") {
        console.log("ATT RESPOSTA:", response);
        toast.success(response.message || 'Página atualizada com sucesso!');
        setModalOpen(false);
      } else {
        alert("ERRO AO Atualizar");
      }

    } catch (error) {
      console.error("Erro ao atualizar conteúdo:", error);
      toast.error(error.message || 'Ocorreu um erro.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
  <div>

    <div style={{
      backgroundColor: 'black',
      padding: '6px 12px',
      color: 'white',
      display: 'flex',
      justifyContent:"space-between",
      alignItems:"center"
    }}>

      <div>
        <Button
          variant="contained" // Botão com fundo sólido
          color="primary"
          onClick={() => closeEdition()}
          sx={{
            minWidth: 'auto', // Remove a largura mínima padrão do botão
            width: '30px',    // Define uma largura fixa
            height: '30px',   // Define uma altura fixa
            padding: '4px',   // Ajusta o preenchimento interno
          }}
        >
          <CloseIcon />
        </Button>
      </div>
      <div></div>
      <div>
        <Button
          variant="contained" // Botão com fundo sólido
          color="primary"
          onClick={() => setModalOpen(true)}
          sx={{
            minWidth: 'auto', // Remove a largura mínima padrão do botão
            width: '30px',    // Define uma largura fixa
            height: '30px',   // Define uma altura fixa
            padding: '4px',   // Ajusta o preenchimento interno
          }}
        >
          <SaveIcon />
        </Button>
      </div>

     

    </div>



    

    {modalOpen ? (
        
          <Modal
      open={modalOpen}
      onClose={() => setModalOpen(false)}
      aria-labelledby="page-form-modal-title"
      aria-describedby="page-form-modal-description"
    >
      <Box sx={style}>
        {/* Cabeçalho do Modal com Título e Botão de Fechar */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography id="page-form-modal-title" variant="h6" component="h2">
            {isEditing && pageUuid ? 'Editar Página' : 'Nova Página'}
          </Typography>
          <IconButton onClick={() => setModalOpen(false)} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Corpo do Modal com o Formulário */}
        <Box component="form" noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="title"
            label="Título da Página"
            name="title"
            autoFocus
            value={formik.values.title}
            onChange={formik.handleChange}
            error={formik.touched.title && Boolean(formik.errors.title)}
            helperText={formik.touched.title && formik.errors.title}
            disabled={isLoading}
          />
          
          {/* Botão de Salvar com Indicador de Loading */}
          <Box sx={{ position: 'relative', mt: 3 }}>
            <Button
              type="button"
              fullWidth
              variant="contained"
              onClick={pageUuid ? handleUpdate :  handleStore}
              disabled={isLoading}
            >
              {isEditing ? 'Salvar Alterações' : 'Criar Página'}
            </Button>
            {isLoading && (
              <CircularProgress
                size={24}
                sx={{
                  color: 'primary.main',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  marginTop: '-12px',
                  marginLeft: '-12px',
                }}
              />
            )}
          </Box>
        </Box>
      </Box>
    </Modal>

      ) : null}


    {contentPage ? 
    <CustomerPage edit={isEditing} page_data={contentPage} setDataPage={setContentPage} />
    :
    <div>VAZIO</div>
}
  </div>
  )
}

export default Edition;