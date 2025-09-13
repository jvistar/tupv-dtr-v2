<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Position_mod extends CI_Model {
        public function __construct() {
            parent::__construct();
        }

        public function get_positions() {
            $this->db->select('id, title, assoc,date_added, last_update');
            $this->db->from('positions');
            $this->db->order_by('title');
            $query = $this->db->get();
            
            return $query->result();
        }

        public function save_new_position() {
            $input = json_decode($this->input->raw_input_stream, true);
            
            $data = array(
                'title' => $input['title'],
				'assoc' => $input['assoc'],
            );

            if ($this->db->insert('positions', $data)) {
                $result['status'] = '200';
                $result['ok'] = true;
                $result['statusText'] = 'Successful';
            } else {
                $result['status'] = '500';
                $result['ok'] = 'false';
                $result['statusText'] = 'UnSuccessful';
            }

            return $result;
        }

        public function update_position() {
            $input = json_decode($this->input->raw_input_stream, true);

            $data = array(
                'title' => $input['title'],
				'assoc' => $input['assoc'],
            );

            $this->db->where('id', $input['id']);
            if ($this->db->update('positions', $data)) {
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

        public function delete_positions() {
            $ids = json_decode($this->input->raw_input_stream, true);

            $this->db->trans_start();
            for ($i = 0; $i < count($ids); $i++) {
                $this->db->where('id', $ids[$i]);
                $this->db->delete('positions');    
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

		public function get_rank_by_position() {
			$assoc = $this->input->raw_input_stream;
			
			$this->db->select('*');            
			$this->db->where('assoc', $assoc);
			$this->db->from('positions');
            $this->db->order_by('title');
            $query = $this->db->get();

			$result['status'] = '200';
			$result['ok'] = 'true';
			$result['statusText'] = 'Successful';
            $result['data'] = $query->result();
            return $result;
		}
        
    
    }
    
    /* End of file Dtr_adjustments_mod.php */
    
?>
