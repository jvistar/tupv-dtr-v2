<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Dtr_adjustments_mod extends CI_Model {
        public function __construct() {
            parent::__construct();
        }

        public function apply_changes() {
            $adjustments = json_decode($this->input->raw_input_stream, true);
            $datestring = 'Y-m-d';

            $timein_am = ($adjustments['timein_am'] !== '') ?  Date(Date($datestring) . ' ' . $adjustments['timein_am']) : NULL;
            $timeout_am = ($adjustments['timeout_am'] !== '') ?  Date(Date($datestring) . ' ' . $adjustments['timeout_am']) : NULL;
            $timein_pm = ($adjustments['timein_pm'] !== '') ?  Date(Date($datestring) . ' ' . $adjustments['timein_pm']) : NULL;
            $timeout_pm = ($adjustments['timeout_pm'] !== '') ?  Date(Date($datestring) . ' ' . $adjustments['timeout_pm']) : NULL;
        
            $data = array(
                'id' => $adjustments['logid'],
                'timein_am' => $timein_am,
                'timeout_am' => $timeout_am,
                'timein_pm' => $timein_pm,
                'timeout_pm' => $timeout_pm,
            );

            $this->db->where('id', $adjustments['logid']);
            if ($this->db->update('logs', $data)) {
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
        
    
    }
    
    /* End of file Dtr_adjustments_mod.php */
    
?>