
package com.erp.stock.api;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api") @CrossOrigin(origins="*", allowedHeaders="*")
public class PingController { @GetMapping("/ping") public java.util.Map<String,String> ping(){ return java.util.Map.of("status","ok"); } }
