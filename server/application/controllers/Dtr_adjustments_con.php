<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Dtr_adjustments_con extends CI_Controller {

        public function __construct(){
            if (isset($_SERVER['HTTP_ORIGIN'])) {
                header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
                header('Access-Control-Allow-Credentials: true');
                header('Access-Control-Max-Age: 86400');    // cache for 1 day
            }
            
            if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {

                if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
                    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");         

                if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
                    header("Access-Control-Allow-Headers:  {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");

                exit(0);
            }
            
            parent::__construct();
    
            $this->load->model('Dtr_adjustments_mod');
        }

        public function apply_changes() {
            $data = $this->Dtr_adjustments_mod->apply_changes();

            echo json_encode($data);
        }
    
    }
    
    /* End of file Dtr_adjustments_con.php */
    
?>