<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Department_mod extends CI_Model {
        public function __construct() {
            parent::__construct();
        }

        public function get_departments() {
            $this->db->select('id, dep_name, dep_code, created_at, updated_at');
            $this->db->from('departments');
            $this->db->order_by('dep_name');
            $query = $this->db->get();
            
            return $query->result();
        }

        public function save_new_department() {
            $data = json_decode($this->input->raw_input_stream, true);

            $data = array(
                'dep_name' => $data['dep_name'],
                'dep_code' => $data['dep_code'],
            );

            if ($this->db->insert('departments', $data)) {
                $result['status'] = '200';
                $result['ok'] = 'true';
                $result['statusText'] = 'Successful';
            } else {
                $result['status'] = '500';
                $result['ok'] = 'false';
                $result['statusText'] = 'UnSuccessful';
            }

            return $result;
        }

        public function update_department() {
            $department = json_decode($this->input->raw_input_stream, true);
            $datestring = 'Y-m-d';

            $data = array(
                'dep_name' => $department['dep_name'],
                'dep_code' => $department['dep_code'],
            );

            $this->db->where('id', $department['id']);
            if ($this->db->update('departments', $data)) {
                $result['status'] = '200';
                $result['ok'] = 'true';
                $result['statusText'] = 'Successful';
            } else {
                $result['status'] = '500';
                $result['ok'] = 'false';
                $result['statusText'] = 'UnSuccessful';
            }

            return $result;
        }

        public function delete_departments() {
            $ids = json_decode($this->input->raw_input_stream, true);

            $this->db->trans_start();
            for ($i = 0; $i < count($ids); $i++) {
                $this->db->where('id', $ids[$i]);
                $this->db->delete('departments');    
            }
            $this->db->trans_complete();

            if ($this->db->trans_status()) {
                $result['status'] = '200';
                $result['ok'] = 'true';
                $result['statusText'] = 'Successful';
            } else {
                $result['status'] = '200';
                $result['ok'] = 'false';
                $result['statusText'] = 'Unsuccessful';
            }
            
            return $result;
        }
        
    
    }
    
    /* End of file Dtr_adjustments_mod.php */
    
?>
