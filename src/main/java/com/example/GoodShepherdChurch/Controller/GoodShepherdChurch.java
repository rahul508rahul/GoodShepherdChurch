package com.example.GoodShepherdChurch.Controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class GoodShepherdChurch {
	
	@RequestMapping("/")
	public String church() {
		return"home";
	}

}
