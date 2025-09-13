<?php

defined('BASEPATH') OR exit('No direct script access allowed');

class Designation_mod extends CI_Model {
    public function __construct() {
        parent::__construct();
    }

    public function get_designations() {
        $this->db->select('id, alias, title, created_at, updated_at');
        $this->db->from('designations');
        $this->db->order_by('title');
        $query = $this->db->get();
        
        return $query->result();
    }

    public function save_new_designation() {
        $input = json_decode($this->input->raw_input_stream, true);
        
        $data = array(
            'alias' => $input['alias'],
            'title' => $input['title']
        );

        if ($this->db->insert('designations', $data)) {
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

	public function update_designation() {
		$input = json_decode($this->input->raw_input_stream, true);

		$data = array(
			'alias' => $input['alias'],
			'title' => $input['title']
		);

		$this->db->where('id', $input['id']);
		if ($this->db->update('designations', $data)) {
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

	public function delete_designations() {
		$ids = json_decode($this->input->raw_input_stream, true);

		$this->db->trans_start();
		for ($i = 0; $i < count($ids); $i++) {
			$this->db->where('id', $ids[$i]);
			$this->db->delete('designations');    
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

/* End of file Designation_mod.php */

?>
